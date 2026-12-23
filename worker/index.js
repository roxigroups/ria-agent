/**
 * Cloudflare Worker entrypoint for riaaiagent.com:
 * - Serves POST /api/voice/token to mint short-lived LiveKit room JWTs via Web Crypto
 * - Serves GET /api/voice/health for deployment diagnostics
 * - Delegates all remaining routes to static SPA assets (env.ASSETS)
 */

const TOKEN_TTL_SECONDS = 15 * 60;
const encoder = new TextEncoder();

function base64UrlEncodeBytes(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlEncodeJson(value) {
  return base64UrlEncodeBytes(encoder.encode(JSON.stringify(value)));
}

/**
 * Sign a LiveKit AccessToken JWT (HS256) natively using Web Crypto.
 */
async function createLiveKitToken({
  apiKey,
  apiSecret,
  identity,
  name,
  roomName,
  metadata,
  ttlSeconds = TOKEN_TTL_SECONDS,
}) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    exp: now + ttlSeconds,
    iss: apiKey,
    nbf: now - 5,
    sub: identity,
    name,
    metadata,
    video: {
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    },
  };

  const signingInput = `${base64UrlEncodeJson(header)}.${base64UrlEncodeJson(payload)}`;
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(apiSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(signingInput),
  );
  const sigEncoded = base64UrlEncodeBytes(new Uint8Array(signature));
  return `${signingInput}.${sigEncoded}`;
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

function validateVisitorPayload(body) {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }

  const trimmedName = String(body.name || "").trim().slice(0, 60);
  if (trimmedName.length < 2) {
    return { error: "Please enter your name." };
  }

  const dialCode =
    typeof body.dialCode === "string" && body.dialCode.startsWith("+")
      ? body.dialCode.trim().slice(0, 6)
      : "+91";

  const rawDigits = String(body.phone || "").replace(/\D/g, "");
  if (!rawDigits) {
    return { error: "Please enter your mobile number." };
  }

  let e164Phone = "";
  if (dialCode === "+91") {
    const national =
      rawDigits.length === 12 && rawDigits.startsWith("91")
        ? rawDigits.slice(2)
        : rawDigits;
    if (!/^[6-9]\d{9}$/.test(national)) {
      return { error: "Please enter a valid 10-digit mobile number." };
    }
    e164Phone = `+91${national}`;
  } else {
    const dialDigits = dialCode.slice(1);
    const national =
      rawDigits.startsWith(dialDigits) && rawDigits.length > dialDigits.length + 5
        ? rawDigits.slice(dialDigits.length)
        : rawDigits;
    if (national.length < 6 || national.length > 15) {
      return { error: "Please enter a valid phone number (6-15 digits)." };
    }
    e164Phone = `${dialCode}${national}`;
  }

  return {
    visitor: {
      name: trimmedName,
      phone: e164Phone,
    },
  };
}

async function handleVoiceToken(request, env) {
  const apiKey = env.LIVEKIT_API_KEY?.trim();
  const apiSecret = env.LIVEKIT_API_SECRET?.trim();
  const livekitUrl = env.LIVEKIT_URL?.trim();

  if (!apiKey || !apiSecret || !livekitUrl) {
    console.error(
      JSON.stringify({
        event: "voice_token_missing_config",
        hasApiKey: Boolean(apiKey),
        hasApiSecret: Boolean(apiSecret),
        hasLivekitUrl: Boolean(livekitUrl),
      }),
    );
    return jsonResponse(
      { error: "Voice service is not configured yet. Please check Worker secrets." },
      500,
    );
  }

  if (!livekitUrl.startsWith("wss://") && !livekitUrl.startsWith("ws://")) {
    return jsonResponse(
      { error: "LIVEKIT_URL must start with wss:// or ws://." },
      500,
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Expected JSON body." }, 400);
  }

  const { visitor, error } = validateVisitorPayload(body);
  if (error) {
    return jsonResponse({ error }, 400);
  }

  const roomName = `ria-web-${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`;
  const identity = `visitor-${crypto.randomUUID().replace(/-/g, "").slice(0, 10)}`;

  const token = await createLiveKitToken({
    apiKey,
    apiSecret,
    identity,
    name: visitor.name,
    roomName,
    metadata: JSON.stringify({
      phone: visitor.phone,
      source: "ria-website-voice",
    }),
  });

  console.log(
    JSON.stringify({
      event: "voice_token_issued",
      roomName,
      identity,
    }),
  );

  return jsonResponse({
    token,
    url: livekitUrl,
    roomName,
    participantName: visitor.name,
  });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/voice/health") {
      if (request.method !== "GET") {
        return jsonResponse({ error: "Method not allowed." }, 405);
      }
      return jsonResponse({
        ok: true,
        configured: Boolean(
          env.LIVEKIT_URL?.trim() &&
            env.LIVEKIT_API_KEY?.trim() &&
            env.LIVEKIT_API_SECRET?.trim(),
        ),
      });
    }

    if (pathname === "/api/voice/token") {
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed." }, 405);
      }
      return handleVoiceToken(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
