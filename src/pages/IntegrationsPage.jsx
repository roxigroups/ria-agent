import { INTEGRATIONS } from "../data/site.js";
import { CallToAction, PageHero, SectionHead, StatusBadge } from "../components/Buttons.jsx";
import { Icon } from "../components/Icon.jsx";
import { IntegrationBeams } from "../components/IntegrationBeams.jsx";
import { WorkflowLanes } from "../components/WorkflowLanes.jsx";

const CONNECTION_STEPS = [
  {
    title: "Data shared",
    actor: "system",
    detail: "Your system shares only the fields needed, by file or API.",
    record: "Source and time",
  },
  {
    title: "Records checked",
    actor: "ria",
    detail:
      "RIA checks format, duplicates and missing values. Rejected rows are explained.",
    record: "Accepted and rejected rows",
  },
  {
    title: "Conversation held",
    actor: "customer",
    detail: "The customer speaks with RIA using the approved information.",
    record: "Customer response",
  },
  {
    title: "Outcome created",
    actor: "ria",
    detail: "The conversation becomes a structured result.",
    record: "Outcome and next action",
  },
  {
    title: "Approval given",
    actor: "team",
    detail: "Where your rules require it, a person approves before anything is sent.",
    record: "Approver",
  },
  {
    title: "System updated",
    actor: "system",
    detail:
      "Your system accepts or rejects the update. Repeated messages do not create duplicates.",
    record: "System response",
  },
];

const ASSESSMENT_ITEMS = [
  "Name and version of your software",
  "A technical contact or vendor",
  "A sample file with personal details removed",
  "The updates RIA should read and write",
  "Your security and access rules",
];

export function IntegrationsPage() {
  return (
    <>
      <PageHero
        title="Your existing software. Now more intelligent."
        text="RIA does not ask you to replace your ERP, CRM or accounting system. It works with the information they already hold."
      />
      <section className="band">
        <div className="wrap">
          <IntegrationBeams />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="What can connect"
            text="Standard is part of normal setup. Assessed means that we review your system, access and data before confirming."
          />
          <ul className="ints">
            {INTEGRATIONS.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <p>{item.text}</p>
                <StatusBadge s={item.status} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="How a connection works"
            text="Select a step to see the detail."
          />
          <WorkflowLanes customer="Customer" steps={CONNECTION_STEPS} />
        </div>
      </section>

      <section className="band">
        <div className="wrap split start">
          <SectionHead title="What we need for an assessment" />
          <ul className="ticks big">
            {ASSESSMENT_ITEMS.map((item) => (
              <li key={item}>
                <Icon name="check" size={22} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction
        title="Ask about your software."
        text="Send us the name of your ERP, CRM or accounting system and what you would like to connect."
      />
    </>
  );
}
