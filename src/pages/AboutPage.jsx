import { ROXY_GROUP_URL } from "../data/site.js";
import { assetUrl } from "../utils/assets.js";
import { Link } from "../utils/router.jsx";
import {
  ActionLink,
  CallToAction,
  PageHero,
  SectionHead,
} from "../components/Buttons.jsx";
import { Icon } from "../components/Icon.jsx";
import { ProductBento } from "../components/ProductBento.jsx";

const AREA_ICONS = {
  ops: "M4 7h10M4 12h16M4 17h7M17 4l3 3-3 3M14 17l3 3 3-3",
  talk: "M4 5h16v10H9l-5 4V5ZM8 9h8M8 12h5",
  intel: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  decide: "M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z",
  future: "M4 18c4-1 6-4 8-8s4-6 8-6M16 4h4v4M4 22h16",
};

function AreaIcon({ id }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={30}
      height={30}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={AREA_ICONS[id]} />
    </svg>
  );
}

const MISSION_TICKS = [
  "Make AI understandable and accessible.",
  "Help businesses identify practical opportunities for AI adoption.",
  "Develop solutions around genuine business requirements.",
  "Improve operational efficiency and customer engagement.",
  "Support informed, data-driven decision-making.",
  "Keep human judgement and accountability central.",
  "Encourage continuous innovation and technology adoption.",
];

const ADAPT_AREAS = [
  [
    "ops",
    "Intelligent operations",
    "Reduce repetitive manual work and improve operational coordination.",
  ],
  [
    "talk",
    "Better customer engagement",
    "Support timely, consistent and intelligent customer communication.",
  ],
  [
    "intel",
    "Business intelligence",
    "Turn business information into useful insights.",
  ],
  [
    "decide",
    "Smarter decision-making",
    "Help management find relevant information and understand operational performance.",
  ],
  [
    "future",
    "Future readiness",
    "Prepare for changing technologies, customer expectations and competition.",
  ],
];

const RESPONSIBLE_POINTS = [
  [
    "Technology with purpose",
    "Technology should solve meaningful business problems, not exist as a novelty.",
  ],
  [
    "AI with human oversight",
    "AI should support people and teams. People keep authority over important decisions and sensitive situations.",
  ],
  [
    "Accessibility for businesses",
    "Useful AI should be understandable and adaptable for businesses of different sizes and industries.",
  ],
  [
    "Responsible intelligence",
    "Data protection, accuracy, transparency, security and proper controls belong in the design and deployment of AI.",
  ],
  [
    "Continuous innovation",
    "Technology keeps changing. Businesses should be encouraged to learn, adapt and improve with it.",
  ],
];

export function AboutPage() {
  return (
    <>
      <PageHero
        title="Empowering businesses for an AI-powered future"
        text="Roxy Group believes the future of business will be shaped by intelligent technologies, connected operations and smarter decision-making. Our vision is to help businesses understand, adopt and benefit from artificial intelligence through practical, accessible and responsible technology. RIA – Roxy Intelligent AI is the platform advancing this vision."
      >
        <div className="btns col">
          <ActionLink href="/products" kind="light">
            Explore RIA solutions
          </ActionLink>
          <Link className="btn line inv" href="/demo">
            Experience RIA
          </Link>
        </div>
      </PageHero>

      <section className="band ab-line" aria-labelledby="ab-line-h">
        <div className="wrap">
          <div className="ab-marks">
            <a
              className="ab-mark"
              href={ROXY_GROUP_URL}
              target="_blank"
              rel="noopener"
              aria-label="Roxy Group website, opens in a new tab"
            >
              <img
                src={assetUrl("/images/about/roxy-light.webp")}
                width={720}
                height={790}
                alt="Roxy Group – We Deliver What We Commit"
              />
            </a>
            <div className="ab-flow" aria-hidden="true">
              <span />
            </div>
            <div className="ab-mark ria">
              <img
                src={assetUrl("/images/about/ria-light.webp")}
                width={720}
                height={463}
                alt="RIA – Roxy Intelligent AI"
              />
            </div>
          </div>

          <div className="ab-line-text">
            <h2 id="ab-line-h">RIA emerges from Roxy Group</h2>
            <p>
              RIA – Roxy Intelligent AI is the AI technology platform of Roxy
              Group. It carries the group’s vision into practical AI solutions
              for businesses.
            </p>
            <dl className="ab-brands">
              <div>
                <dt>Roxy Group</dt>
                <dd>
                  The group vision and its commitment to business innovation and
                  technology adoption.
                </dd>
              </div>
              <div>
                <dt>RIA – Roxy Intelligent AI</dt>
                <dd>
                  The AI technology platform that advances this vision through
                  specialised business solutions.
                </dd>
              </div>
            </dl>
            <a
              className="btn line"
              href={ROXY_GROUP_URL}
              target="_blank"
              rel="noopener"
            >
              Visit Roxy Group
            </a>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap ab-who">
          <SectionHead title="A vision to bring AI closer to every business" />
          <div className="ab-cols">
            <p>
              Roxy Group believes artificial intelligence should not remain
              limited to large technology companies or organisations with
              extensive technical resources. Businesses of every size, in every
              industry, should have the opportunity to understand, adopt and
              benefit from it.
            </p>
            <p>
              Our vision is to make this transition practical, with intelligent
              solutions that help businesses improve operations, strengthen
              customer engagement, automate repetitive work and make
              better-informed decisions. Through RIA – Roxy Intelligent AI, we
              are working to make AI-powered business intelligence and
              automation more accessible, useful and adaptable.
            </p>
          </div>
        </div>
      </section>

      <section className="band blue ab-vision">
        <div className="wrap">
          <h2>Our vision</h2>
          <blockquote>
            To empower businesses to embrace artificial intelligence, adopt
            emerging technologies and transform the way they operate, compete
            and grow in the future.
          </blockquote>
        </div>
      </section>

      <section className="band">
        <div className="wrap split start">
          <div>
            <SectionHead title="Our mission" />
            <p className="ab-mission">
              To make meaningful technology adoption easier for businesses by
              developing practical, intelligent and responsible solutions that
              improve productivity, strengthen business capabilities and create
              opportunities for sustainable growth.
            </p>
          </div>
          <ul className="ticks ab-ticks">
            {MISSION_TICKS.map((item) => (
              <li key={item}>
                <Icon name="check" size={20} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="The future belongs to businesses that adapt"
            text="AI is changing how businesses communicate, serve customers, manage operations, analyse information and make decisions. These are the areas where that change is felt first."
          />
          <ul className="ab-areas">
            {ADAPT_AREAS.map(([iconId, title, desc]) => (
              <li key={title}>
                <AreaIcon id={iconId} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap split start">
          <div>
            <SectionHead title="Turning our vision into practical AI solutions" />
            <p className="ab-p">
              RIA – Roxy Intelligent AI is an AI-powered technology platform
              that helps businesses adopt intelligent communication, automation
              and business intelligence. It brings specialised AI capabilities
              together for the needs of different industries.
            </p>
            <p className="ab-p">
              Its purpose is to help organisations move beyond isolated manual
              processes towards connected, intelligent and manageable workflows.
            </p>
          </div>

          <ol
            className="ab-shift"
            aria-label="From manual work to intelligent workflows"
          >
            <li>
              <strong>Isolated manual processes</strong>
              <span>
                Calls, follow-ups and reports handled by hand, in separate
                places.
              </span>
            </li>
            <li>
              <strong>Connected workflows</strong>
              <span>
                Conversations, records and next steps linked in one approved
                process.
              </span>
            </li>
            <li>
              <strong>Intelligent, managed business</strong>
              <span>
                Clear information for managers, with people in charge of
                decisions.
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="One vision. Seven intelligent solutions."
            text="Two families of products, each built for a different business need."
          />
          <ProductBento />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead title="Our approach to responsible innovation" />
          <dl className="trust">
            {RESPONSIBLE_POINTS.map(([title, desc]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <SectionHead
              title="Preparing businesses for what comes next"
              text="Our journey is focused on helping businesses adopt intelligent technologies step by step and prepare for the next phase of digital and AI transformation. Through RIA, we aim to build solutions for different industries, business sizes and ways of working."
            />
            <p className="ab-p">
              Our first focus is meaningful adoption and customer value in
              India. We will explore international markets over time, through
              suitable technology and business partnerships.
            </p>
          </div>
          <div className="btns col">
            <ActionLink href="/global">Global solutions</ActionLink>
            <ActionLink href="/partners" kind="line">
              Partner with RIA
            </ActionLink>
          </div>
        </div>
      </section>

      <CallToAction
        title="The future of business is intelligent. Let’s build it together."
        text="Explore how RIA can help your organisation understand, adopt and benefit from practical AI solutions."
        actions={
          <>
            <ActionLink href="/products" kind="light">
              Explore RIA products
            </ActionLink>
            <Link className="btn line inv" href="/demo">
              Experience RIA
            </Link>
            <Link className="btn line inv" href="/partners">
              Partner with RIA
            </Link>
          </>
        }
      />
    </>
  );
}
