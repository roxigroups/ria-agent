# RIA Realtime Voice Agent (VM `34.47.147.126`)

This folder runs the Python voice agent that joins LiveKit rooms created by `POST /api/voice/token` on the Cloudflare Worker (`riaaiagent.com`), using **OpenAI** (STT + LLM), **Smallest AI** (Lightning TTS), and **Silero VAD**.

## 1. GCP Firewall Ports (`34.47.147.126`)

Ensure ingress is open to the VM for:
- `TCP 443` — TLS WebSocket signaling (`wss://lk.riaaiagent.com`)
- `TCP 7881` — WebRTC ICE/TCP fallback
- `UDP 50000-60000` — WebRTC audio media streams

## 2. LiveKit Server & TLS Proxy (`wss://`)

Browsers loaded on `https://riaaiagent.com` block insecure `ws://34.47.147.126:7880`.
Point a DNS A record (for example `lk.riaaiagent.com` with Cloudflare Proxy **DNS only / grey cloud** so TLS & UDP match `34.47.147.126`, or use `34-47-147-126.sslip.io`), then run LiveKit and Caddy:

1. Copy [deploy/livekit.yaml](deploy/livekit.yaml) to `/etc/livekit/livekit.yaml` and fill in `RIA_LIVEKIT_KEY` secret.
2. Copy [deploy/Caddyfile](deploy/Caddyfile) to `/etc/caddy/Caddyfile` and reload Caddy (`sudo systemctl reload caddy`).

## 3. Python Agent Setup on VM

```bash
python3 -m venv /opt/ria-voice-agent/.venv
source /opt/ria-voice-agent/.venv/bin/activate
pip install -r agent/requirements.txt

cp agent/.env.example agent/.env
# Fill in LIVEKIT_API_SECRET, OPENAI_API_KEY, and SMALLEST_API_KEY in agent/.env

python agent.py download-files
python agent.py start
```

For production, install [deploy/ria-voice-agent.service](deploy/ria-voice-agent.service) into `/etc/systemd/system/ria-voice-agent.service` and run:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now ria-voice-agent
```

## 4. Cloudflare Worker Secrets

Set these once on your `ria-agent` Worker (and in `.dev.vars` locally):

```bash
npx wrangler secret put LIVEKIT_URL        # e.g. wss://lk.riaaiagent.com
npx wrangler secret put LIVEKIT_API_KEY    # RIA_LIVEKIT_KEY
npx wrangler secret put LIVEKIT_API_SECRET
```
