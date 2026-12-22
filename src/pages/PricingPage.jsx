import { useId, useState } from "react";
import {
  BILLING_CONFIG,
  LAUNCH_OFFER_LABEL,
  MINUTES_LIMITS,
  PRICING_PLANS,
  USAGE_PRESETS,
  clampMinutes,
  estimateMonthlyCost,
  formatINR,
  formatNumber,
} from "../data/pricing.js";
import { getProductBySlug, getProductPath } from "../data/products.js";
import { JumpLink, Link } from "../utils/router.jsx";
import {
  ActionLink,
  CallToAction,
  FaqList,
  PageHero,
  ProductLinks,
  SectionHead,
} from "../components/Buttons.jsx";
import { Icon, iconForSlug } from "../components/Icon.jsx";

const productName = (slug) => getProductBySlug(slug).name;

const CALLING_RATES_SUMMARY = PRICING_PLANS.map(
  (plan) => `${getProductBySlug(plan.slug).short}: ${formatINR(plan.rate)} per minute`,
).join(". ");

const TELEPHONY_ANSWER =
  BILLING_CONFIG.telephonyIncluded === null
    ? "Your written proposal states whether telecom carrier charges are included in the calling rate or billed separately. We confirm this before you start."
    : BILLING_CONFIG.telephonyIncluded
      ? "The published calling rates include standard telecom carrier charges within the scope stated in your proposal."
      : "Telecom carrier charges are billed separately from the calling rate and are shown in your proposal.";

const WALLET_TERMS_TEXT = `${BILLING_CONFIG.walletTerms
  .slice(0, -1)
  .join(", ")} and ${BILLING_CONFIG.walletTerms.at(-1)}`;

const PRICING_FAQS = [
  {
    q: "What is included in the monthly RIA subscription?",
    a: "Access to the product you choose, with its dashboard, reports, the workflows set up for your business, user access for your team and product configuration. The features of each product are listed on this page. Limits such as the number of users are confirmed in your proposal.",
  },
  {
    q: "Are AI calling minutes included in the subscription?",
    a: "No. The subscription does not include calling minutes. AI calling is paid separately from your prepaid wallet.",
  },
  {
    q: "How does the RIA wallet work?",
    a: `You add funds to your RIA wallet. When AI calls take place, the billable minutes are deducted at your product’s rate. Before you add funds, your proposal sets out ${WALLET_TERMS_TEXT}.`,
  },
  {
    q: "What are the calling rates for each product?",
    a: `${CALLING_RATES_SUMMARY}.`,
  },
  {
    q: "How is monthly calling expenditure calculated?",
    a: "Monthly billable minutes × your product’s calling rate. Add your subscription to get the estimated monthly total. The calculator on this page does this for you.",
  },
  {
    q: "Are telecom charges included in the calling rate?",
    a: TELEPHONY_ANSWER,
  },
  {
    q: "How are billable calling minutes calculated?",
    a: "How minutes are measured and rounded, and how unanswered, failed, voicemail and transferred calls are treated, is stated in your proposal before you start.",
  },
  {
    q: "What happens when the wallet balance is insufficient?",
    a: "AI calling is paid from wallet funds, so keep enough balance for the calls you plan. What happens when the balance runs low is set out in your proposal.",
  },
  {
    q: "Can I use more than one RIA product?",
    a: "Yes. Each product has its own subscription and calling rate. If you need several products across branches, RIA Enterprise Intelligence may suit you better.",
  },
  {
    q: "Can I upgrade or change my subscription?",
    a: "You can add another product later. Our team confirms in writing how a change takes effect and from which date.",
  },
  {
    q: "Are taxes included in the published prices?",
    a: `No. ${BILLING_CONFIG.taxNote} Taxes are shown on your proposal and invoice.`,
  },
  {
    q: "Does RIA offer custom Enterprise pricing?",
    a: "Yes. RIA Enterprise Intelligence is priced for each organisation, based on modules, branches, users, integrations, deployment, calling volume, implementation and support.",
  },
  {
    q: "How can I request a demonstration?",
    a: "Use Book a demo on this page and choose the product. Our team will arrange a demonstration with your kind of workflow.",
  },
];

function PricingCalculator() {
  const id = useId();
  const [selectedSlug, setSelectedSlug] = useState(PRICING_PLANS[0].slug);
  const [minutesInput, setMinutesInput] = useState(String(MINUTES_LIMITS.start));

  const estimate = estimateMonthlyCost(
    selectedSlug,
    clampMinutes(minutesInput, MINUTES_LIMITS.maxTyped),
  );
  const selectedName = getProductBySlug(selectedSlug).name;

  return (
    <div className="pr-calc">
      <div className="pr-in">
        <fieldset>
          <legend>1. Choose a product</legend>
          <div className="pr-seg">
            {PRICING_PLANS.map((plan) => (
              <label
                key={plan.slug}
                className={plan.slug === selectedSlug ? "on" : ""}
              >
                <input
                  type="radio"
                  name={`${id}-p`}
                  value={plan.slug}
                  checked={plan.slug === selectedSlug}
                  onChange={() => setSelectedSlug(plan.slug)}
                />
                <Icon name={iconForSlug(plan.slug)} size={20} />
                <span>{getProductBySlug(plan.slug).short}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="pr-min">
          <label htmlFor={`${id}-m`}>
            2. Monthly billable AI calling minutes
          </label>
          <input
            id={`${id}-m`}
            type="number"
            inputMode="numeric"
            min={0}
            max={MINUTES_LIMITS.maxTyped}
            step={1}
            value={minutesInput}
            onChange={(e) =>
              setMinutesInput(
                e.target.value === ""
                  ? ""
                  : String(clampMinutes(e.target.value, MINUTES_LIMITS.maxTyped)),
              )
            }
            onBlur={() => setMinutesInput(String(estimate.minutes))}
          />
          <input
            type="range"
            aria-label="Monthly billable minutes"
            min={0}
            max={MINUTES_LIMITS.sliderMax}
            step={MINUTES_LIMITS.step}
            value={Math.min(estimate.minutes, MINUTES_LIMITS.sliderMax)}
            onChange={(e) => setMinutesInput(e.target.value)}
          />
          <p className="pr-scale">
            <span>0</span>
            <span>{formatNumber(MINUTES_LIMITS.sliderMax / 2)}</span>
            <span>{formatNumber(MINUTES_LIMITS.sliderMax)}+</span>
          </p>
        </div>
      </div>

      <div className="pr-out" aria-live="polite">
        <p className="pr-sel">{selectedName}</p>
        <dl>
          <div>
            <dt>Monthly subscription (launch offer)</dt>
            <dd>{formatINR(estimate.subscription)}</dd>
          </div>
          <div>
            <dt>Estimated AI calling, from your wallet</dt>
            <dd>{formatINR(estimate.calling)}</dd>
          </div>
          <div className="tot">
            <dt>Estimated monthly total</dt>
            <dd>{formatINR(estimate.total)}</dd>
          </div>
        </dl>
        <p className="pr-formula">
          {formatNumber(estimate.minutes)} minutes × {formatINR(estimate.plan.rate)}{" "}
          per minute = {formatINR(estimate.calling)}
          <br />
          {formatINR(estimate.subscription)} subscription +{" "}
          {formatINR(estimate.calling)} calling = {formatINR(estimate.total)}
        </p>
        <p className="note">
          An estimate before applicable taxes and any separately billed
          telephony charges. Your invoice depends on actual billable usage.
        </p>
      </div>
    </div>
  );
}

export function PricingPage() {
  const getFeaturesByStage = (slug, stage) =>
    getProductBySlug(slug)
      .features.filter((f) => f.stage === stage)
      .map((f) => f.name);

  return (
    <>
      <PageHero
        title="Powerful AI. Transparent pricing. Flexible usage."
        text="Choose the RIA intelligence solution that fits your business. Pay a monthly subscription for your selected AI platform and use a prepaid wallet for calling, based on actual billable usage."
      >
        <ul className="ticks pr-hl">
          {[
            "Three specialised AI intelligence products",
            "Transparent monthly subscriptions",
            "Separate prepaid AI calling wallet",
            "Custom enterprise solutions",
          ].map((item) => (
            <li key={item}>
              <Icon name="check" size={20} />
              {item}
            </li>
          ))}
        </ul>
        <div className="btns">
          <JumpLink to="plans" className="btn light">
            Explore pricing
          </JumpLink>
          <Link className="btn line inv" href="/contact?type=demo">
            Book a demo
          </Link>
        </div>
      </PageHero>

      <section className="band" id="plans">
        <div className="wrap">
          <SectionHead
            title="Choose your RIA intelligence product"
            text="A monthly platform subscription, with AI calling paid separately from your wallet."
          />
          <ul className="pr-cards">
            {PRICING_PLANS.map((plan) => (
              <li key={plan.slug}>
                <div className="pr-top">
                  <Icon name={iconForSlug(plan.slug)} size={26} />
                  <span className="pr-tag">{LAUNCH_OFFER_LABEL}</span>
                </div>
                <h3>{productName(plan.slug)}</h3>
                <p className="pr-pitch">{plan.pitch}</p>
                <div className="pr-price">
                  <p className="pr-was">
                    <span className="pr-sr">Regular price </span>
                    <s>{formatINR(plan.regular)}</s> /month
                  </p>
                  <p className="pr-now">
                    <span className="pr-sr">Launch price </span>
                    <strong>{formatINR(plan.launch)}</strong>
                    <span>/month</span>
                  </p>
                </div>
                <p className="pr-rate">
                  <span>AI calling</span>
                  <strong>{formatINR(plan.rate)} per billable minute</strong>
                  <small>
                    Paid from your wallet. Not included in the subscription.
                  </small>
                </p>
                <div className="btns col">
                  <ActionLink
                    href={`/contact?type=commercial&product=${plan.slug}&plan=launch`}
                  >
                    Get started
                  </ActionLink>
                  <ActionLink href={getProductPath(plan.slug)} kind="line">
                    Explore product
                  </ActionLink>
                </div>
                <Link
                  className="pr-demo"
                  href={`/contact?type=demo&product=${plan.slug}`}
                >
                  Book a demo of this product
                </Link>
              </li>
            ))}
          </ul>
          <p className="note pr-under">
            Monthly prices in Indian rupees. {BILLING_CONFIG.taxNote} After you
            choose Get started, our team confirms your setup and sends the
            subscription details.
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="One platform subscription. One transparent usage wallet."
            text="Your monthly cost has two parts. They are billed separately."
          />
          <div className="pr-two">
            <section>
              <span className="pr-n">Part 1</span>
              <h3>Platform subscription</h3>
              <p>A fixed monthly amount for the RIA product you choose.</p>
              <ul className="ticks">
                {[
                  "Access to the selected product",
                  "Its dashboard and reports",
                  "Workflows configured for your business",
                  "User access for your team",
                  "Product configuration with our team",
                ].map((item) => (
                  <li key={item}>
                    <Icon name="check" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="note">
                Limits such as the number of users or campaigns are confirmed in
                your proposal.
              </p>
            </section>

            <section>
              <span className="pr-n">Part 2</span>
              <h3>Prepaid AI calling wallet</h3>
              <p>
                You add funds to your RIA wallet. Billable AI calling minutes
                are deducted at your product’s rate.
              </p>
              <table className="pr-table">
                <thead>
                  <tr>
                    <th scope="col">Product</th>
                    <th scope="col">Wallet deduction</th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_PLANS.map((plan) => (
                    <tr key={plan.slug}>
                      <th scope="row">{getProductBySlug(plan.slug).short}</th>
                      <td>{formatINR(plan.rate)}/minute</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          <p className="pr-key">
            <Icon name="info" size={22} />
            <span>
              <strong>
                AI calling charges are separate from the monthly subscription.
              </strong>{" "}
              The subscription does not include free calling minutes.
            </span>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="How the wallet works"
            text="Five steps from choosing a product to paying for actual use."
          />
          <ol className="steps">
            {[
              [
                "Choose your RIA product",
                "Select Marketing, Ordering or Collection Intelligence.",
              ],
              [
                "Activate your subscription",
                "Pay the monthly platform subscription.",
              ],
              [
                "Add wallet funds",
                "Add funds to your prepaid RIA calling wallet.",
              ],
              [
                "Start AI calling",
                "Use the AI agent for your business workflow.",
              ],
              [
                "Usage is deducted",
                "The wallet is debited for actual billable AI calling usage.",
              ],
            ].map(([title, desc]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
          <p className="note gap2">
            How you add funds and check your balance is explained when your
            account is set up.
          </p>
        </div>
      </section>

      <section className="band tint" id="calculator">
        <div className="wrap">
          <SectionHead
            title="Estimate your monthly cost"
            text="Choose a product and enter your expected billable minutes. The estimate updates as you type."
          />
          <PricingCalculator />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Understand your monthly investment before you start"
            text="Illustrative estimates at launch-offer prices. Actual invoices depend on actual billable usage."
          />
          <div className="pr-ex">
            {USAGE_PRESETS.map((preset) => (
              <section key={preset.label}>
                <h3>
                  {preset.label}: {formatNumber(preset.minutes)} minutes a month
                </h3>
                <div className="scroll">
                  <table className="pr-table">
                    <thead>
                      <tr>
                        <th scope="col">
                          <span className="pr-sr">Item</span>
                        </th>
                        {PRICING_PLANS.map((plan) => (
                          <th key={plan.slug} scope="col">
                            {getProductBySlug(plan.slug).short}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Product subscription", (e) => formatINR(e.subscription)],
                        ["AI calling minutes", (e) => formatNumber(e.minutes)],
                        ["Calling rate", (e) => `${formatINR(e.plan.rate)}/min`],
                        ["Wallet deduction", (e) => formatINR(e.calling)],
                        ["Estimated monthly total", (e) => formatINR(e.total)],
                      ].map(([rowLabel, fmt], idx) => (
                        <tr key={rowLabel} className={idx === 4 ? "tot" : ""}>
                          <th scope="row">{rowLabel}</th>
                          {PRICING_PLANS.map((plan) => (
                            <td key={plan.slug}>
                              {fmt(estimateMonthlyCost(plan.slug, preset.minutes))}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>
          <p className="note">
            Before applicable taxes and any separately billed telephony charges.
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="Your RIA platform subscription"
            text="What each subscription covers, from the product information on this site."
          />
          <div className="pr-inc">
            {PRICING_PLANS.map((plan) => {
              const product = getProductBySlug(plan.slug);
              const assessedItems = [
                ...product.features
                  .filter((f) => f.stage === "assessed")
                  .map((f) => f.name),
                ...product.integrations
                  .filter((i) => i.status !== "Standard")
                  .map((i) => i.name),
              ];
              return (
                <section key={plan.slug}>
                  <h3>
                    <Icon name={iconForSlug(plan.slug)} size={22} />
                    {product.name}
                  </h3>
                  <dl>
                    <div>
                      <dt>Included</dt>
                      <dd>{getFeaturesByStage(plan.slug, "available").join(", ")}.</dd>
                    </div>
                    <div>
                      <dt>Configured during setup</dt>
                      <dd>
                        {getFeaturesByStage(plan.slug, "configured").join(", ") ||
                          "None listed"}
                        .
                      </dd>
                    </div>
                    <div>
                      <dt>Subject to technical assessment</dt>
                      <dd>{assessedItems.join(", ")}.</dd>
                    </div>
                    <div>
                      <dt>Charged separately</dt>
                      <dd>
                        AI calling from your wallet at {formatINR(plan.rate)} per
                        billable minute. Telecom charges and taxes as stated in
                        your proposal.
                      </dd>
                    </div>
                  </dl>
                  <Link href={getProductPath(plan.slug)}>
                    See every feature of {product.short}
                  </Link>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split start">
          <SectionHead
            title="How AI calling billing works"
            text="Clear principles now. Detailed terms in writing before you pay."
          />
          <div>
            <ul className="ticks">
              {[
                "The wallet is separate from the subscription.",
                "Wallet funds are used only for billable AI calling.",
                "Usage is deducted at the rate of your selected product.",
                "You can review your calling usage.",
                "Your product’s rate is shown to you before you start.",
                "Any separately billed telephony cost is disclosed to you.",
              ].map((item) => (
                <li key={item}>
                  <Icon name="check" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="pr-terms">
              <h3>Set out in your proposal before you add funds</h3>
              <ul className="dots">
                {BILLING_CONFIG.walletTerms.map((term) => (
                  <li key={term}>{term[0].toUpperCase() + term.slice(1)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="Calling rates, telecom charges and taxes"
            text="Three separate items, so nothing is hidden."
          />
          <dl className="trust pr-abc">
            <div>
              <dt>AI platform calling charge</dt>
              <dd>
                The published rate for your product: {CALLING_RATES_SUMMARY}.
              </dd>
            </div>
            <div>
              <dt>Telecom carrier charge</dt>
              <dd>{TELEPHONY_ANSWER}</dd>
            </div>
            <div>
              <dt>GST and other taxes</dt>
              <dd>
                {BILLING_CONFIG.taxNote} They are shown on your proposal and
                invoice.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="band deep pr-ent" id="enterprise">
        <div className="wrap split start">
          <div>
            <SectionHead title="Built for complex business requirements" />
            <p className="pr-ent-name">RIA Enterprise Intelligence</p>
            <p>
              A unified intelligence platform for organisations that need
              advanced business workflows, several intelligence modules,
              enterprise integrations and flexible deployment.
            </p>
            <ProductLinks
              slugs={[
                "distribution-intelligence",
                "chitfund-intelligence",
                "institutional-intelligence",
                "banking-intelligence",
              ]}
            />
            <p className="pr-ent-cta">
              <ActionLink href="/contact?type=proposal" kind="light">
                Request an enterprise consultation
              </ActionLink>
            </p>
          </div>
          <div>
            <h3>Your proposal is based on</h3>
            <ul className="ticks">
              {[
                "Selected modules",
                "Number of branches and business units",
                "Number of users and workflows",
                "Integration requirements",
                "Deployment architecture",
                "Calling volume",
                "Implementation and onboarding",
                "Support and service requirements",
              ].map((item) => (
                <li key={item}>
                  <Icon name="check" size={20} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="note">
              Enterprise pricing is prepared for each organisation. It is not
              published.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="Pricing questions" />
          <FaqList items={PRICING_FAQS} />
        </div>
      </section>

      <CallToAction
        title="Start with the product that fits your business."
        text="Tell us which product you need and how many calls you expect. We will confirm your setup and your costs in writing."
        actions={
          <>
            <ActionLink href="/contact?type=commercial" kind="light">
              Get started
            </ActionLink>
            <Link className="btn line inv" href="/contact?type=demo">
              Book a demo
            </Link>
            <Link className="btn line inv" href="/contact?type=proposal">
              Request an enterprise consultation
            </Link>
          </>
        }
      />
    </>
  );
}
