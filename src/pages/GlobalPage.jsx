import { GLOBAL_MARKETS } from "../data/site.js";
import { ActionLink, CallToAction, PageHero, SectionHead } from "../components/Buttons.jsx";
import { GlobalGlobe } from "../components/GlobalGlobe.jsx";

const LOCALISATION_POINTS = [
  [
    "Multilingual AI",
    "Telugu, Hindi and English come first. Other languages are configured and tested before customers hear them.",
  ],
  [
    "Language and accent",
    "Vocabulary, formality, product names and accent are set with local speakers.",
  ],
  [
    "Local telephony",
    "Numbers, calling rules, caller identity and providers are assessed for the country.",
  ],
  [
    "Currency and business terms",
    "Amounts, dates, tax words and trade terms follow local use.",
  ],
  [
    "Local ERP and CRM",
    "We review the systems used in that market before promising a connection.",
  ],
  [
    "Data protection",
    "Consent, recording, retention and customer rights are reviewed with local legal advice.",
  ],
  [
    "Deployment location",
    "Where data is stored is discussed when law or policy requires it.",
  ],
  [
    "Implementation partner",
    "A local partner can help with setup, training and support.",
  ],
];

const COUNTRY_STEPS = [
  [
    "Discuss the workflow",
    "Choose one product, one customer group and one language.",
  ],
  [
    "Check the rules",
    "Review calling, recording and data protection law with local advice.",
  ],
  [
    "Test language and systems",
    "Try real accents, local numbers, currency and the software in use.",
  ],
  [
    "Run a small pilot",
    "Use a limited list with a local partner, then review together.",
  ],
];

const AFFORDABILITY_POINTS = [
  ["Modular subscriptions", "Choose one product and add others later."],
  ["Usage-based pricing", "Calling charges follow the minutes used."],
  [
    "Economical model routing",
    "Simple tasks can use a lighter AI model. Harder ones use a stronger model.",
  ],
  [
    "Shared infrastructure",
    "A shared cloud keeps the starting cost lower where it is suitable.",
  ],
  [
    "Dedicated deployment",
    "Available for discussion when policy or volume requires it.",
  ],
  ["Enterprise scale", "Add branches, languages and workflows in stages."],
];

export function GlobalPage() {
  return (
    <>
      <PageHero
        title="Intelligent automation. Built for businesses everywhere."
        text="India is our starting point. We are ready to discuss other markets, one country and one workflow at a time."
      >
        <ActionLink href="/contact?type=partnership" kind="light">
          Discuss your market
        </ActionLink>
      </PageHero>

      <section className="band deep world">
        <div className="wrap split">
          <div>
            <SectionHead
              title="Starting from India"
              text="India is where RIA’s products and first workflows were built. The other markets shown are under consideration."
            />
            <p className="note">Drag the globe to turn it.</p>
          </div>
          <GlobalGlobe />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Markets we are considering"
            text="This is our planning list. It does not mean that RIA operates in each country today. Languages and legal points are starting references and must be confirmed locally."
          />
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Market</th>
                  <th scope="col">Business languages</th>
                  <th scope="col">Currency</th>
                  <th scope="col">Data protection reference</th>
                </tr>
              </thead>
              <tbody>
                {GLOBAL_MARKETS.map((market) => (
                  <tr key={market.name} className={market.base ? "base" : ""}>
                    <th scope="row">
                      {market.name}
                      {market.base && (
                        <span className="status std">Starting market</span>
                      )}
                    </th>
                    <td>{market.languages}</td>
                    <td>{market.currency}</td>
                    <td>{market.law}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band blue">
        <div className="wrap">
          <SectionHead title="What changes for each country" />
          <dl className="caps inv">
            {LOCALISATION_POINTS.map(([title, desc]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="How we assess a new country"
            text="Nothing is launched until these four steps are complete."
          />
          <ol className="steps four">
            {COUNTRY_STEPS.map(([title, desc]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <SectionHead
            title="Work with us in your country"
            text="We want to hear from software companies, consultants and implementation teams who know their local customers."
          />
          <div className="btns col">
            <ActionLink href="/contact?type=partnership">
              Discuss an implementation partnership
            </ActionLink>
            <ActionLink href="/partners" kind="line">
              See partnership options
            </ActionLink>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="AI that a growing business can afford"
            text="Our commercial approach is simple: begin small and pay for what is useful."
          />
          <dl className="trust">
            {AFFORDABILITY_POINTS.map(([title, desc]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CallToAction
        title="Bring RIA to your market."
        text="We welcome distributors, software companies and implementation partners who know their local customers."
      />
    </>
  );
}
