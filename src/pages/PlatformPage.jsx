import { CAPABILITIES, TRUST_PRACTICES } from "../data/site.js";
import { CallToAction, PageHero, SectionHead } from "../components/Buttons.jsx";
import { WorkflowStory } from "../components/WorkflowStory.jsx";

export function PlatformPage() {
  return (
    <>
      <PageHero
        title="The platform behind the products"
        text="Every RIA product uses the same idea: let AI handle the conversation, and let clear rules control the decisions."
      />
      <section className="band">
        <div className="wrap">
          <SectionHead title="Three layers with separate jobs" />
          <ol className="layers">
            <li>
              <h3>Rules and data</h3>
              <p>
                Checks records, permissions, calling hours and limits. It decides
                what RIA is allowed to say or do.
              </p>
            </li>
            <li>
              <h3>Conversation</h3>
              <p>
                Understands speech, asks questions and responds in the chosen
                language. It cannot change your official records.
              </p>
            </li>
            <li>
              <h3>Outcome and workflow</h3>
              <p>
                Turns the conversation into a fixed result, saves it and starts
                the next approved step.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="band blue">
        <div className="wrap">
          <SectionHead
            title="From data to insight"
            text="A common path shared by the products. Each uses the steps it needs."
          />
          <WorkflowStory />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Shared capabilities"
            text="Where a capability needs extra setup, it says so."
          />
          <dl className="caps">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title}>
                <dt>{cap.title}</dt>
                <dd>
                  {cap.text}
                  {cap.note && <span className="status ass">{cap.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band tint" id="trust">
        <div className="wrap">
          <SectionHead
            title="Trust and governance"
            text="Ask us for written answers during your security review. We will also tell you what is not in place."
          />
          <dl className="trust">
            {TRUST_PRACTICES.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
