import { CONTACTS } from "../data/site.js";
import { ActionLink, PageHero, SectionHead, StatusBadge } from "../components/Buttons.jsx";
import { EnquiryForm } from "../components/EnquiryForm.jsx";

const PARTNER_TYPES = [
  [
    "ERP companies",
    "Offer collection calls and voice ordering to your existing users.",
  ],
  ["CRM companies", "Add lead calling, qualification and callbacks."],
  [
    "Accounting software providers",
    "Turn outstanding reports into organised follow-up.",
  ],
  [
    "Institutional software companies",
    "Add admission, fee and parent calling to school and college systems.",
  ],
  [
    "Industry software companies",
    "Bring RIA to chit companies, distributors or finance teams.",
  ],
  ["Technology consultants", "Advise on workflow, data and adoption."],
  ["Telecom providers", "Support local numbers, routing and quality."],
  [
    "Regional technology distributors",
    "Introduce RIA to your dealer network.",
  ],
  [
    "International implementation partners",
    "Adapt, launch and support RIA in your country.",
  ],
];

const PARTNER_MODELS = [
  [
    "Referral",
    "You introduce a customer. Our team manages the discussion and delivery.",
  ],
  [
    "Channel",
    "You market RIA, support onboarding and remain close to the customer.",
  ],
  [
    "Integration",
    "We connect your software with RIA after a joint technical review.",
  ],
  [
    "Implementation",
    "You configure, train and support customers in an agreed market.",
  ],
];

const PARTNER_BENEFITS = [
  [
    "Work with your existing software",
    "Your product stays the main system. RIA adds conversations and follow-up beside it.",
  ],
  [
    "Shared customer acquisition",
    "Joint demonstrations with clear agreement on who owns each lead.",
  ],
  [
    "New AI capability",
    "Offer your customers voice ordering, collection calls or enquiry handling without building it yourself.",
  ],
  [
    "Commercial partnership",
    "Terms are agreed individually. We discuss them directly and do not publish percentages.",
  ],
  [
    "Implementation partnership",
    "A shared plan for data, launch, training and support.",
  ],
  [
    "Joint market development",
    "Enter a new region or industry together, one workflow at a time.",
  ],
];

const PARTNER_TECH = [
  [
    "File exchange",
    "Standard",
    "Excel or CSV files move between your product and RIA. This is the quickest way to begin.",
  ],
  [
    "API and webhooks",
    "Assessed per customer",
    "Signed requests and events after a joint technical review.",
  ],
  [
    "Single sign-on",
    "Planned",
    "One login for your users. Scoped with a committed partner.",
  ],
  [
    "Embedded RIA screens",
    "Planned",
    "RIA inside your own product. Scoped with a committed partner.",
  ],
];

export function PartnersPage() {
  return (
    <>
      <PageHero
        title="Your software. Your existing customers. RIA intelligence."
        text="The RIA Connect Partner Alliance helps software and service companies add AI communication and workflow automation to what they already offer."
      >
        <ActionLink href="/contact?type=partnership" kind="light">
          Become an RIA Connect Partner
        </ActionLink>
      </PageHero>

      <section className="band">
        <div className="wrap">
          <SectionHead title="Who we want to work with" />
          <ul className="who">
            {PARTNER_TYPES.map(([title, desc]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band blue">
        <div className="wrap split">
          <SectionHead
            title="Ways to work together"
            text="Roles, territory, support and commercial terms are agreed in writing for each partner."
          />
          <ul className="points">
            {PARTNER_MODELS.map(([title, desc]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="What a partnership can include" />
          <dl className="trust">
            {PARTNER_BENEFITS.map(([title, desc]) => (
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
            title="How our software can work together"
            text="We tell you what is ready and what is not."
          />
          <ul className="ints">
            {PARTNER_TECH.map(([title, status, desc]) => (
              <li key={title}>
                <strong>{title}</strong>
                <p>{desc}</p>
                <StatusBadge s={status} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint" id="join">
        <div className="wrap split start">
          <SectionHead
            title="Start a partnership discussion"
            text={`Your enquiry goes to ${CONTACTS.partnerships}.`}
          />
          <EnquiryForm preset="partnership" />
        </div>
      </section>
    </>
  );
}
