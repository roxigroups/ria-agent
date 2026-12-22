export const PRICING_PLANS = [
  {
    slug: "marketing-intelligence",
    regular: 12999,
    launch: 9999,
    rate: 5,
    pitch:
      "For businesses that want intelligent lead engagement, enquiry qualification, customer follow-ups and marketing communication.",
  },
  {
    slug: "ordering-intelligence",
    regular: 14999,
    launch: 9999,
    rate: 6,
    pitch:
      "For businesses that want to streamline customer order conversations, product identification, quantity confirmation and order workflows.",
  },
  {
    slug: "collection-intelligence",
    regular: 8999,
    launch: 5999,
    rate: 4,
    pitch:
      "For businesses that want structured payment follow-ups, promise-to-pay tracking, collection communication and operational reporting.",
  },
];

export const LAUNCH_OFFER_LABEL = "Launch offer";

export const USAGE_PRESETS = [
  { label: "Light usage", minutes: 500 },
  { label: "Regular usage", minutes: 1000 },
  { label: "Higher usage", minutes: 2500 },
];

export const MINUTES_LIMITS = {
  start: 1000,
  sliderMax: 10000,
  step: 50,
  maxTyped: 1000000,
};

export const BILLING_CONFIG = {
  telephonyIncluded: null,
  taxNote: "Prices are before applicable taxes.",
  walletTerms: [
    "the minimum amount you can add",
    "how long funds remain valid and whether they carry forward",
    "refunds of unused funds",
    "how calling minutes are measured and rounded",
    "how unanswered, failed, voicemail and transferred calls are treated",
    "what happens when the balance runs low",
  ],
};

export const getPlanBySlug = (slug) =>
  PRICING_PLANS.find((plan) => plan.slug === slug);

const inrFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

export const formatINR = (amount) =>
  `₹${inrFormatter.format(Math.round(amount))}`;

export const formatNumber = (num) => inrFormatter.format(num);

export const clampMinutes = (val, max = Infinity) => {
  const parsed = Math.floor(Number(String(val).replace(/[^\d]/g, "")) || 0);
  return Math.min(Math.max(parsed, 0), max);
};

export function estimateMonthlyCost(slug, minutesInput) {
  const plan = getPlanBySlug(slug);
  const minutes = clampMinutes(minutesInput);
  const calling = minutes * plan.rate;
  return {
    plan,
    minutes,
    subscription: plan.launch,
    calling,
    total: plan.launch + calling,
  };
}
