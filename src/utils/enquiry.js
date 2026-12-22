import { CONTACTS, GLOSSARY } from "../data/site.js";
import {
  PRODUCTS,
  PRODUCT_COMPARISONS,
  PRODUCT_NAME_PATTERNS,
} from "../data/products.js";
import { BILLING_CONFIG, PRICING_PLANS, formatINR } from "../data/pricing.js";

export const STATUS_INFO = {
  available: {
    label: "Available",
    text: "Part of the product. You can ask to see it in a demonstration.",
  },
  configured: {
    label: "Configured during setup",
    text: "Set up with your rules, wording or data before launch.",
  },
  assessed: {
    label: "Needs technical assessment",
    text: "Depends on your systems and access. Confirmed after a review.",
  },
  planned: {
    label: "Planned",
    text: "In the product plan. Not offered as ready today.",
  },
};

const stripSeparators = (text) => text.replace(/[ -]/g, "");

export function hasSensitiveInfo(text) {
  if (
    /\b(otp|pin|cvv|cvc|password|passcode|passwd)\b\s*(number|code|is|was|:|=|-)*\s*\S*\d/i.test(
      text,
    ) ||
    /\bpassword\s*(is|:|=)\s*\S+/i.test(text) ||
    /\b[A-Z]{5}\d{4}[A-Z]\b/i.test(text)
  ) {
    return true;
  }

  for (const match of text.matchAll(/(\+?)\d(?:[ -]?\d){11,18}/g)) {
    const digits = stripSeparators(match[0]).replace("+", "");
    if (
      !match[1] &&
      (digits.length >= 13 ||
        /^\d{4}[ -]\d{4}[ -]\d{4}$/.test(match[0]) ||
        !digits.startsWith("91"))
    ) {
      return true;
    }
  }
  return false;
}

export const SENSITIVE_WARNING =
  "For your safety, please do not share card numbers, identity numbers, PINs, passwords, CVVs or OTPs here. I have not sent or kept that message. RIA never needs them.";

export const KNOWLEDGE_BASE = [
  ...PRODUCTS.flatMap((product) => [
    {
      id: `${product.slug}:what`,
      slug: product.slug,
      q: `what is ${product.name} ${product.short} overview about purpose do`,
      a: `${product.name}: ${product.value}`,
    },
    {
      id: `${product.slug}:flow`,
      slug: product.slug,
      q: `how does ${product.short} work workflow steps process`,
      a: `${product.name} follows these steps: ${product.workflow.map((step) => step.title.toLowerCase()).join(", ")}.`,
    },
    {
      id: `${product.slug}:int`,
      slug: product.slug,
      q: `${product.short} integration connect erp crm excel api software`,
      a: `For ${product.name}: ${product.integrations.map((item) => `${item.name} (${item.status.toLowerCase()})`).join("; ")}.`,
    },
    {
      id: `${product.slug}:data`,
      slug: product.slug,
      q: `${product.short} what data need start requirements prepare`,
      a: `To start with ${product.name}, prepare: ${product.inputs.map((item) => item.toLowerCase()).join("; ")}.`,
    },
    ...product.features.map((feat, idx) => ({
      id: `${product.slug}:f${idx}`,
      slug: product.slug,
      q: `${feat.name} ${feat.what}`,
      a: `${feat.name} (${product.name}): ${feat.what} ${feat.how} Status: ${STATUS_INFO[feat.stage].label.toLowerCase()}.${
        feat.stage === "planned" || feat.stage === "assessed"
          ? " The RIA team must confirm this for your business."
          : ""
      }`,
    })),
    {
      id: `${product.slug}:start`,
      slug: product.slug,
      q: `${product.short} implementation implement start pilot rollout setup onboarding steps begin`,
      a: `${product.name} starts in stages: ${product.implementation.map((step) => step.title.toLowerCase()).join(", ")}. You bring: ${product.youBring.map((item) => item.toLowerCase()).join(", ")}. The RIA team confirms the timeline.`,
    },
    {
      id: `${product.slug}:rep`,
      slug: product.slug,
      q: `${product.short} reports dashboard analytics monitoring`,
      a: `${product.name} reports include: ${product.reports.map((rep) => `${rep.name.toLowerCase()} (${rep.shows.toLowerCase()})`).join("; ")}.`,
    },
    ...product.faqs.map((faq, idx) => ({
      id: `${product.slug}:q${idx}`,
      slug: product.slug,
      q: faq.q,
      a: faq.a,
    })),
  ]),
  ...GLOSSARY.map(([term, desc], idx) => ({
    id: `glossary:${idx}`,
    q: `what does ${term} mean ${term}`,
    a: `${term}: ${desc}`,
  })),
  {
    id: "ria",
    q: "what is ria roxy intelligent ai who are you company platform",
    a: "RIA – Roxy Intelligent AI – is Roxy Group’s AI business platform. It has seven products in two families: three AI agents for marketing, collections and ordering, and four enterprise products for distribution, chit funds, institutions and banking.",
  },
  {
    id: "roxy",
    q: "roxy group parent company history founded owner",
    a: "RIA is an AI technology initiative of Roxy Group, a business group founded in Hyderabad in 1980. More at roxygroup.in.",
  },
  {
    id: "all",
    q: "products list seven all which products do you have offer",
    a: `The seven products are: ${PRODUCTS.map((p) => p.name).join(", ")}.`,
  },
  {
    id: "lang",
    q: "languages speak telugu hindi english arabic language support accent",
    a: "Telugu, Hindi and English are the launch languages. Other languages are configured for the region and tested before use.",
  },
  {
    id: "deploy",
    q: "cloud deployment hosting on premise private dedicated server",
    a: "RIA is offered as cloud software. Dedicated cloud and private deployment are not standard offers. They are discussed and assessed for larger requirements.",
  },
  {
    id: "countries",
    q: "country countries available global uae kenya nigeria africa international",
    a: "India is our starting market. We welcome enquiries from other countries and will tell you plainly what is ready and what must be configured for yours.",
  },
  {
    id: "partner",
    q: "partner partnership reseller commission alliance become partner",
    a: `The RIA Connect Partner Alliance is for software companies, consultants, telecom providers and regional implementation partners. Terms are agreed individually. Write to ${CONTACTS.partnerships}.`,
  },
  {
    id: "start",
    q: "how do i start begin implementation onboarding pilot timeline how long",
    a: "Most projects begin with one workflow and a small list. We review your data, set the rules and wording, run a limited pilot, compare results and then decide on expansion. The RIA team confirms the timeline after seeing your data.",
  },
  {
    id: "integr",
    q: "integration integrations connect software erp crm tally marg busy sap zoho api webhook",
    a: "Excel and CSV import is standard. Live connections with an ERP, CRM or accounting system are reviewed first, so the RIA team must confirm yours. Tell us the software name and version.",
  },
  {
    id: "voicecall",
    q: "voice calls record recording ai disclose",
    a: "RIA says that it is an AI assistant on calls. Recording, consent and calling hours are agreed for each customer and country before launch.",
  },
  {
    id: "jobs",
    q: "job internship career hiring vacancy",
    a: `For internships and careers, write to ${CONTACTS.careers}.`,
  },
];

export function compareProductsFromQuery(query) {
  if (!/\b(differen\w*|compare\w*|comparison|versus|vs|or|between)\b/i.test(query)) {
    return null;
  }
  const matchedSlugs = PRODUCT_NAME_PATTERNS.filter(([re]) => re.test(query)).map(
    ([, slug]) => slug,
  );
  if (matchedSlugs.length !== 2) return null;
  const pairMatch = PRODUCT_COMPARISONS.find((entry) =>
    entry.pair.every((slug) => matchedSlugs.includes(slug)),
  );
  const [first, second] = matchedSlugs.map((slug) =>
    PRODUCTS.find((p) => p.slug === slug),
  );
  return {
    text:
      pairMatch?.text ??
      `${first.name}: ${first.summary} ${second.name}: ${second.summary}`,
    links: pairMatch ? [...pairMatch.pair] : matchedSlugs,
  };
}

const STOP_WORDS = new Set(
  "the a an is are was do does did you your we our i my me to of for in on and or can it this that with how what which who when will be have has from at as please tell about want need".split(
    " ",
  ),
);

const tokenize = (text) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N} ]/gu, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    .map((token) =>
      token.length > 4 ? token.replace(/(ies|ing|ed|es|s)$/, "") : token,
    );

const INDEXED_KB = KNOWLEDGE_BASE.map((entry) => ({
  p: entry,
  q: new Set(tokenize(entry.q)),
  a: new Set(tokenize(entry.a)),
}));

const TERM_DOC_FREQ = new Map();
for (const entry of INDEXED_KB) {
  for (const term of new Set([...entry.q, ...entry.a])) {
    TERM_DOC_FREQ.set(term, (TERM_DOC_FREQ.get(term) ?? 0) + 1);
  }
}

export function searchKnowledgeBase(query, activeSlug, limit = 4) {
  const tokens = [...new Set(tokenize(query))];
  return INDEXED_KB.map(({ p, q, a }) => {
    let score = 0;
    for (const token of tokens) {
      const idf = Math.log(
        1 + INDEXED_KB.length / (TERM_DOC_FREQ.get(token) ?? INDEXED_KB.length),
      );
      if (q.has(token)) score += 2 * idf;
      else if (a.has(token)) score += 0.7 * idf;
    }
    if (score > 0 && activeSlug && p.slug === activeSlug) {
      score += 2.5;
    }
    return {
      p,
      s: tokens.length ? score / Math.sqrt(tokens.length) : 0,
    };
  })
    .filter((item) => item.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit);
}

function answerPricingQuery(lowerText) {
  const matchedPlan = PRICING_PLANS.find((plan) =>
    lowerText.includes(plan.slug.split("-")[0]),
  );
  const describePlan = (plan) =>
    `${PRODUCTS.find((p) => p.slug === plan.slug).name}: ${formatINR(
      plan.launch,
    )} a month at the launch offer (regular ${formatINR(
      plan.regular,
    )}), plus AI calling at ${formatINR(
      plan.rate,
    )} per billable minute from a prepaid wallet`;

  if (
    /\b(distribution|chit|institution|school|college|bank|enterprise)/.test(
      lowerText,
    ) &&
    !matchedPlan
  ) {
    return {
      text: "RIA Enterprise Intelligence, including Distribution, Chitfund, Institutional and Banking Intelligence, is priced for each organisation. Our team can prepare a proposal.",
      action: "enquire",
    };
  }

  return {
    text: `${
      matchedPlan
        ? `${describePlan(matchedPlan)}.`
        : `${PRICING_PLANS.map(describePlan).join(". ")}.`
    } Calling minutes are not included in the subscription. ${
      BILLING_CONFIG.taxNote
    } See the pricing page for a cost calculator.`,
    links: matchedPlan ? [matchedPlan.slug] : undefined,
    action: "enquire",
  };
}

export function guardChatInput(text) {
  if (hasSensitiveInfo(text)) return { text: SENSITIVE_WARNING };
  const lower = text.toLowerCase();
  if (
    /\b(price|pricing|cost|costs|quote|charge|charges|fees for ria|rate|subscription|how much|discount)\b/.test(
      lower,
    ) &&
    !/fee reminder|fee management|price list/.test(lower)
  ) {
    return answerPricingQuery(lower);
  }
  if (
    /\b(soc ?2|hipaa|iso ?27001|gdpr|pci|certif\w*|compliant|compliance|rbi|regulator\w*)\b/.test(
      lower,
    )
  ) {
    return {
      text: "I cannot confirm any certification or regulatory approval. Our team can explain the current security practices and answer your review questions in writing.",
      action: "enquire",
    };
  }
  if (
    /\b(human|person|representative|agent to call|call me|speak to someone|talk to someone)\b/.test(
      lower,
    )
  ) {
    return {
      text: `You can call our team on ${CONTACTS.phone}, write to ${CONTACTS.business}, or leave your details here.`,
      action: "human",
    };
  }
  if (
    /\b(my balance|my account|my invoice|my payment|my order|my fee|my loan|my chit|customer data|customer list|password|otp)\b/.test(
      lower,
    )
  ) {
    return {
      text: "This public assistant cannot see customer or account information. Please contact the business that serves you, and do not share passwords or OTPs here.",
      action: "human",
    };
  }
  return null;
}

export function answerChatQuery(query, activeSlug) {
  const guarded = guardChatInput(query);
  if (guarded) return guarded;

  const comparison = compareProductsFromQuery(query);
  if (comparison) return comparison;

  if (/\b(which|what|all|list|show)\b.*\bproducts\b/i.test(query)) {
    return { text: KNOWLEDGE_BASE.find((item) => item.id === "all").a };
  }

  const termQuery =
    /^(?:what(?:'s| is| does| are)|define|meaning of)\s+(?:an?\s+|the\s+)?(.+?)(?:\s+mean)?\??$/i
      .exec(query.trim())?.[1]
      ?.toLowerCase();

  const glossaryHit =
    termQuery &&
    GLOSSARY.find(
      ([term]) =>
        term.toLowerCase().replace(/ \(.*/, "") === termQuery ||
        term.toLowerCase().includes(`(${termQuery})`),
    );

  if (glossaryHit) {
    return { text: `${glossaryHit[0]}: ${glossaryHit[1]}` };
  }

  if (
    !activeSlug &&
    /\b(start|begin|implement\w*|onboard\w*|pilot)\b/i.test(query) &&
    !PRODUCT_NAME_PATTERNS.some(([re]) => re.test(query))
  ) {
    return {
      text: KNOWLEDGE_BASE.find((item) => item.id === "start").a,
      action: undefined,
    };
  }

  const hits = searchKnowledgeBase(query, activeSlug, 3);
  if (!hits.length || hits[0].s < 2.4) {
    return {
      text: "I do not have an approved answer to that, so the RIA team would need to confirm it. I can connect you with them, or you can ask about a product, how it works or what it connects to.",
      action: "human",
    };
  }
  return {
    text: hits[0].p.a,
    links: hits[0].p.slug ? [hits[0].p.slug] : undefined,
  };
}

const NEED_MATCHERS = [
  [/chit|subscriber|auction/i, "chitfund-intelligence"],
  [
    /school|college|student|admission|education|institut|parent|campus/i,
    "institutional-intelligence",
  ],
  [/\bbank(s|ing)?\b/i, "banking-intelligence"],
  [/order|sku|picklist|warehouse/i, "ordering-intelligence"],
  [
    /collect|payment|overdue|receivable|outstanding|credit|invoice/i,
    "collection-intelligence",
  ],
  [
    /lead|marketing|enquir|campaign|sales call|insurance/i,
    "marketing-intelligence",
  ],
  [
    /distribut|retailer|dealer|brand|network|branch|territor|wholesale/i,
    "distribution-intelligence",
  ],
];

export const suggestProductsFromText = (text) =>
  NEED_MATCHERS.filter(([re]) => re.test(text))
    .map(([, slug]) => slug)
    .slice(0, 3);

export const ENQUIRY_CATEGORIES = [
  { id: "partnership", label: "Strategic partnership", to: CONTACTS.partnerships },
  { id: "careers", label: "Internship or career", to: CONTACTS.careers },
  { id: "proposal", label: "Business proposal", to: CONTACTS.business },
  { id: "demo", label: "Product demonstration", to: CONTACTS.business },
  {
    id: "commercial",
    label: "Pricing or commercial enquiry",
    to: CONTACTS.business,
  },
];

export const getCategoryEmail = (categoryId) =>
  ENQUIRY_CATEGORIES.find((item) => item.id === categoryId)?.to;

const cleanText = (val, maxLen) =>
  String(val ?? "")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLen);

const cleanSingleLine = (val, maxLen) => cleanText(val, maxLen).replace(/\s+/g, " ");

export function validateEnquiry(input) {
  const raw = input && typeof input === "object" ? input : {};
  const data = {
    name: cleanSingleLine(raw.name, 100),
    business: cleanSingleLine(raw.business, 150),
    country: cleanSingleLine(raw.country, 80),
    email: cleanSingleLine(raw.email, 200),
    phone: cleanSingleLine(raw.phone, 30),
    category: cleanSingleLine(raw.category, 30),
    product: cleanSingleLine(raw.product, 60),
    message: cleanText(raw.message, 3000),
    consent: raw.consent === true,
    website: cleanSingleLine(raw.website, 200),
    source: cleanSingleLine(raw.source, 120),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = "Enter your full name.";
  if (!data.country) errors.country = "Enter your country.";
  if (!/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(data.email)) {
    errors.email = "Enter an email address like name@company.com.";
  }
  if (data.phone && !/^\+?[\d\s().-]{7,20}$/.test(data.phone)) {
    errors.phone =
      "Enter the number with its country code, for example +91 98765 43210.";
  }
  if (!getCategoryEmail(data.category)) {
    errors.category = "Choose what your enquiry is about.";
  }
  if (data.product && !PRODUCTS.some((p) => p.slug === data.product)) {
    errors.product = "Choose a product from the list.";
  }
  if (data.message.length < 10) {
    errors.message = "Tell us a little more, in at least 10 characters.";
  } else if (hasSensitiveInfo(data.message)) {
    errors.message =
      "Please remove card, identity or secret code details. We never need them.";
  }
  if (!data.consent) {
    errors.consent = "Please agree so that we can reply to you.";
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function formatEnquiryBody(data) {
  const productName =
    PRODUCTS.find((p) => p.slug === data.product)?.name ?? "Not specified";
  return [
    `Name: ${data.name}`,
    `Business: ${data.business || "Not given"}`,
    `Country: ${data.country}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not given"}`,
    `Enquiry: ${ENQUIRY_CATEGORIES.find((c) => c.id === data.category)?.label}`,
    `Product: ${productName}`,
    "",
    data.message,
  ].join("\n");
}

export const buildMailtoHref = (data) =>
  `mailto:${getCategoryEmail(data.category)}?subject=${encodeURIComponent(
    `Website enquiry from ${data.name}`,
  )}&body=${encodeURIComponent(formatEnquiryBody(data))}`;

export async function submitEnquiry(data) {
  const validation = validateEnquiry(data);
  if (!validation.ok) {
    return { status: "invalid", errors: validation.errors };
  }
  return { status: "not_connected" };
}
