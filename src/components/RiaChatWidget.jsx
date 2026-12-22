import { useEffect, useRef, useState } from "react";
import { CONTACTS } from "../data/site.js";
import { getProductBySlug, getProductPath } from "../data/products.js";
import { trackEvent } from "../utils/analytics.js";
import { assetUrl } from "../utils/assets.js";
import {
  SENSITIVE_WARNING,
  answerChatQuery,
  hasSensitiveInfo,
  submitEnquiry,
  suggestProductsFromText,
} from "../utils/enquiry.js";
import { Link, usePathname } from "../utils/router.jsx";
import { EnquiryAlert } from "./EnquiryForm.jsx";
import { Icon } from "./Icon.jsx";

const GREETING =
  "Hello! Welcome to RIA. I’m RIA, your business assistant on this website. May I know your name so I can personally welcome you?";

const STATIC_MODE = true;

function ChatLeadForm({ who, product, done, cancel }) {
  const [form, setForm] = useState({
    name: who.name,
    business: who.business,
    country: who.country,
    email: "",
    phone: "",
    category: "demo",
    product,
    message: who.need
      ? `Requirement: ${who.need}`
      : "I would like to see a product demonstration.",
    consent: false,
    website: "",
    source: "RIA assistant",
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const field = (name, label, type = "text") => (
    <div className="field">
      <label htmlFor={`l-${name}`}>{label}</label>
      <input
        id={`l-${name}`}
        type={type}
        value={form[name]}
        aria-invalid={!!errors[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
      />
      {errors[name] && <p className="err">{errors[name]}</p>}
    </div>
  );

  return (
    <form
      className="lead"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const res = await submitEnquiry(form);
        setSubmitting(false);
        if (res.status === "invalid") {
          setErrors(res.errors);
          return;
        }
        setErrors({});
        setResult(res);
        if (res.status === "sent") {
          trackEvent("enquiry_sent", { category: "demo" });
          done(
            `Thank you. Your request has been sent. Your reference is ${res.id}.`,
          );
        }
      }}
    >
      <strong>Ask our team to contact you</strong>
      {field("name", "Full name")}
      {field("country", "Country")}
      {field("email", "Email", "email")}
      {field("phone", "Phone (optional)", "tel")}
      {field("message", "What you need")}

      <div className="field check">
        <input
          id="l-consent"
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
        />
        <label htmlFor="l-consent">
          I agree that RIA may use these details to reply.
        </label>
        {errors.consent && <p className="err">{errors.consent}</p>}
      </div>

      {result && result.status !== "sent" && (
        <EnquiryAlert data={form} result={result} />
      )}

      <div className="btns">
        <button className="btn solid sm" disabled={submitting}>
          {submitting ? "Sending…" : "Send request"}
        </button>
        <button type="button" className="btn line sm" onClick={cancel}>
          Back to chat
        </button>
      </div>
    </form>
  );
}

export function RiaChatWidget() {
  const pathname = usePathname() ?? "/";
  const activeSlug = pathname.startsWith("/products/")
    ? pathname.split("/")[2]
    : undefined;
  const activeProduct = activeSlug ? getProductBySlug(activeSlug) : undefined;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ text: GREETING }]);
  const [stage, setStage] = useState("name");
  const [profile, setProfile] = useState({
    name: "",
    business: "",
    country: "",
    need: "",
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [speakReplies, setSpeakReplies] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [modelMode, setModelMode] = useState(false);

  const logRef = useRef(null);
  const inputRef = useRef(null);
  const fabRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      trackEvent("concierge_open");
    };
    addEventListener("ria:open", onOpen);
    setSpeechSupported(
      !STATIC_MODE &&
        ("SpeechRecognition" in window || "webkitSpeechRecognition" in window),
    );
    return () => removeEventListener("ria:open", onOpen);
  }, []);

  useEffect(() => {
    if (!open || STATIC_MODE) return;
    fetch("/api/concierge")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setModelMode(data?.mode === "model"))
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    if (open && matchMedia("(min-width: 700px)").matches) {
      inputRef.current?.focus();
    }
    if (!open) {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, showLeadForm, open]);

  const appendReply = (reply) => {
    setMessages((prev) => [...prev, reply]);
    if (speakReplies && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(reply.text));
    }
  };

  const recommendFromNeed = (needText, userName) => {
    const slugs = suggestProductsFromText(needText);
    return slugs.length
      ? {
          text: `Thank you${userName ? `, ${userName}` : ""}. From what you describe, I would look at ${
            slugs.length > 1 ? "these products" : "this product"
          }. You can ask me how it works, what it connects to or what data you need.`,
          links: slugs,
        }
      : {
          text: "Thank you. I am not certain which product fits that yet. Is it mainly about enquiries, payments, orders or reporting?",
        };
  };

  async function askAssistant(text) {
    if (!STATIC_MODE) {
      try {
        const res = await fetch("/api/concierge", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ text, page: activeSlug }),
        });
        if (res.ok) return await res.json();
      } catch {
        // Fallback to local knowledge base
      }
    }
    return answerChatQuery(text, activeSlug);
  }

  async function handleSend(rawText) {
    const text = rawText.trim().slice(0, 600);
    if (!text || loading) return;

    setInput("");
    if (hasSensitiveInfo(text)) {
      appendReply({ text: SENSITIVE_WARNING });
      return;
    }

    setMessages((prev) => [...prev, { me: true, text }]);

    const isQuestion =
      /\?|^(what|how|who|can|does|do|is|are|which|where|when|why|tell me|show)\b/i.test(
        text,
      );

    if (isQuestion || stage === "chat") {
      setLoading(true);
      const reply = await askAssistant(text);
      setLoading(false);
      if (
        stage === "chat" &&
        reply.action === "human" &&
        suggestProductsFromText(text).length &&
        !isQuestion
      ) {
        appendReply(recommendFromNeed(text, profile.name));
      } else {
        appendReply(reply);
      }
      return;
    }

    if (stage === "name") {
      const cleanName = text
        .replace(/^(hi|hello|hey)[, ]+/i, "")
        .replace(/^(my name is|i am|i'm|this is|it's)\s+/i, "")
        .replace(/[.!].*$/, "")
        .slice(0, 40);
      setProfile({ ...profile, name: cleanName });
      setStage("business");
      appendReply({
        text: `Welcome, ${cleanName}. It is good to meet you. What kind of business are you in?`,
      });
      return;
    }

    if (stage === "business") {
      setProfile({ ...profile, business: text });
      setStage("country");
      appendReply({ text: "Thank you. Which country are you based in?" });
      return;
    }

    if (stage === "country") {
      setProfile({ ...profile, country: text });
      setStage("need");
      appendReply({
        text: activeProduct
          ? `Noted. You are looking at ${activeProduct.name}. What would you like it to help with?`
          : "Noted. What would you most like to improve: enquiries, payments, orders, reporting or something else?",
      });
      return;
    }

    setProfile({ ...profile, need: text });
    setStage("chat");
    appendReply(
      recommendFromNeed(`${text} ${profile.business}`, profile.name),
    );
  }

  const handleSkip = () => {
    setMessages((prev) => [...prev, { me: true, text: "Skip" }]);
    if (stage === "name") {
      setStage("business");
      appendReply({ text: "No problem. What kind of business are you in?" });
    } else {
      setStage("chat");
      appendReply({
        text: "That is fine. Ask me anything about RIA’s products.",
      });
    }
  };

  const toggleMic = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const SpeechRec =
      window.SpeechRecognition ?? window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    recognitionRef.current = rec;
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.onresult = (e) => setInput(e.results[0][0].transcript);
    rec.onerror = () => {
      setListening(false);
      appendReply({
        text: "I could not use the microphone. You can type your question instead.",
      });
    };
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  };

  const quickChips =
    stage !== "chat"
      ? []
      : activeProduct
        ? [
            `How does ${activeProduct.short} work?`,
            "What does it connect to?",
            "What data do I need?",
          ]
        : [
            "Which products do you have?",
            "Which languages are supported?",
            "Ordering or Distribution?",
            "How do I start?",
          ];

  const handleChip = (chip) =>
    handleSend(
      activeProduct && chip !== quickChips[0]
        ? `${activeProduct.short}: ${chip}`
        : chip,
    );

  const closeChat = () => {
    setOpen(false);
    fabRef.current?.focus();
  };

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        className="fab"
        aria-expanded={open}
        aria-controls="ria-chat"
        onClick={() => {
          if (open) {
            closeChat();
          } else {
            setOpen(true);
            trackEvent("concierge_open");
          }
        }}
      >
        <img
          src={assetUrl("/images/ria-avatar.webp")}
          width={192}
          height={192}
          alt=""
          loading="lazy"
        />
        <span>Talk to RIA</span>
      </button>

      <section
        id="ria-chat"
        className="chat"
        hidden={!open}
        role="dialog"
        aria-label="RIA website assistant"
      >
        <header>
          <img
            src={assetUrl("/images/ria-avatar.webp")}
            width={192}
            height={192}
            alt=""
            loading="lazy"
          />
          <div>
            <strong>RIA</strong>
            <span>{modelMode ? "AI assistant" : "Website guide"}</span>
          </div>
          <button
            type="button"
            className="ib"
            aria-pressed={speakReplies}
            aria-label={
              speakReplies ? "Stop reading replies aloud" : "Read replies aloud"
            }
            onClick={() => {
              if (speakReplies) window.speechSynthesis?.cancel();
              setSpeakReplies(!speakReplies);
            }}
          >
            <Icon name="sound" size={20} />
          </button>
          <button
            type="button"
            className="ib"
            aria-label="Close assistant"
            onClick={closeChat}
          >
            <Icon name="close" size={20} />
          </button>
        </header>

        <div className="chat-log" ref={logRef} role="log" aria-live="polite">
          {messages.map((msg, idx) => (
            <div key={idx} className={msg.me ? "m me" : "m"}>
              <p>{msg.text}</p>
              {msg.links?.map((slug) => (
                <Link
                  key={slug}
                  href={getProductPath(slug)}
                  onClick={() => {
                    if (innerWidth < 700) setOpen(false);
                  }}
                >
                  {getProductBySlug(slug).name}
                </Link>
              ))}
              {msg.action && !showLeadForm && idx === messages.length - 1 && (
                <div className="m-act">
                  <button
                    type="button"
                    className="btn line sm"
                    onClick={() => setShowLeadForm(true)}
                  >
                    Leave my details
                  </button>
                  <a className="btn line sm" href={CONTACTS.tel}>
                    Call {CONTACTS.phone}
                  </a>
                </div>
              )}
            </div>
          ))}

          {loading && <p className="m wait">RIA is looking that up…</p>}

          {showLeadForm && (
            <ChatLeadForm
              who={profile}
              product={
                activeProduct?.slug ??
                suggestProductsFromText(`${profile.need} ${profile.business}`)[0] ??
                ""
              }
              done={(msg) => {
                if (msg) {
                  setShowLeadForm(false);
                  appendReply({ text: msg });
                }
              }}
              cancel={() => setShowLeadForm(false)}
            />
          )}
        </div>

        {!showLeadForm && (
          <div className="chat-foot">
            {(stage === "name" ||
              stage === "business" ||
              stage === "country" ||
              stage === "need") && (
              <button type="button" className="chip" onClick={handleSkip}>
                {stage === "name"
                  ? "Continue without a name"
                  : "Skip the questions"}
              </button>
            )}

            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chip"
                onClick={() => handleChip(chip)}
              >
                {chip}
              </button>
            ))}

            {stage === "chat" && (
              <button
                type="button"
                className="chip"
                onClick={() => setShowLeadForm(true)}
              >
                Book a demo
              </button>
            )}

            <button
              type="button"
              className="chip"
              onClick={() =>
                appendReply({
                  text: `You can call our team on ${CONTACTS.phone}, or leave your details and the right person will contact you.`,
                  action: "human",
                })
              }
            >
              Speak to a person
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
            >
              <label className="sr" htmlFor="ria-input">
                Message to RIA
              </label>
              <input
                ref={inputRef}
                id="ria-input"
                autoComplete="off"
                maxLength={600}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  stage === "name"
                    ? "Your name, or a question"
                    : "Type your message"
                }
              />
              {speechSupported && (
                <button
                  type="button"
                  className="ib"
                  aria-pressed={listening}
                  aria-label={
                    listening ? "Stop listening" : "Speak your message"
                  }
                  onClick={toggleMic}
                >
                  <Icon name="mic" size={20} />
                </button>
              )}
              <button
                type="submit"
                className="ib go"
                aria-label="Send message"
                disabled={loading}
              >
                <Icon name="send" size={20} />
              </button>
            </form>

            <p>
              {modelMode
                ? "An AI model words these replies from approved information."
                : "Replies are selected from approved information. No AI model is used here."}{" "}
              Please do not share passwords, OTPs or account details.
              {speechSupported &&
                " Voice input uses your browser’s speech service."}
            </p>
          </div>
        )}
      </section>
    </>
  );
}
