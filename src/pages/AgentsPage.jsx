import { getProductBySlug, getProductPath } from "../data/products.js";
import { Link } from "../utils/router.jsx";
import { CallToAction, PageHero, SectionHead } from "../components/Buttons.jsx";
import { Icon } from "../components/Icon.jsx";

const COLLECTION_AGENT_URL = "https://riaaiagent.cc/";

export function AgentsPage() {
  const collection = getProductBySlug("collection-intelligence");
  const marketing = getProductBySlug("marketing-intelligence");

  return (
    <>
      <PageHero
        title="RIA AI Agents"
        text="Choose an AI agent below to launch or explore how it works for your business."
      />

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Select an agent"
            text="Launch Collection Agent directly or explore Marketing Agent."
          />

          <div className="agents-grid">
            <a href={COLLECTION_AGENT_URL} className="agent-btn glow">
              <span className="pico">
                <Icon name="collection" size={28} />
              </span>
              <span className="agent-btn-body">
                <strong>Collection Agent</strong>
                <span>{collection.summary}</span>
              </span>
              <span className="btn solid">
                Launch Collection Agent
                <Icon name="arrow" size={18} />
              </span>
            </a>

            <Link
              href={getProductPath("marketing-intelligence")}
              className="agent-btn glow"
            >
              <span className="pico">
                <Icon name="marketing" size={28} />
              </span>
              <span className="agent-btn-body">
                <strong>Marketing Agent</strong>
                <span>{marketing.summary}</span>
              </span>
              <span className="btn line">
                Explore Marketing Agent
                <Icon name="arrow" size={18} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
