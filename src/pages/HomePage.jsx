import { INDUSTRIES, WORKFLOW_STEPS } from "../data/site.js";
import { PRODUCTS } from "../data/products.js";
import { Link } from "../utils/router.jsx";
import { ActionLink, CallToAction, SectionHead } from "../components/Buttons.jsx";
import { HeroStage } from "../components/HeroStage.jsx";
import { IndustryScene } from "../components/IndustryScene.jsx";
import { ProductBento } from "../components/ProductBento.jsx";
import { ScreenGallery } from "../components/ScreenGallery.jsx";

const pickScreen = (slug, id) => {
  const product = PRODUCTS.find((p) => p.slug === slug);
  const screen = product.screens.find((s) => s.id === id);
  return {
    ...screen,
    title: product.short,
    caption: `${screen.title}. ${screen.caption}`,
  };
};

const HOME_SCREENS = [
  pickScreen("ordering-intelligence", "o-cc-dash"),
  pickScreen("collection-intelligence", "c-command"),
  pickScreen("chitfund-intelligence", "h-dashboard"),
  pickScreen("institutional-intelligence", "i-school"),
  pickScreen("marketing-intelligence", "m-overview"),
];

export function HomePage() {
  return (
    <>
      <HeroStage />

      <section className="band brief">
        <div className="wrap">
          <dl>
            <div>
              <dt>What RIA is</dt>
              <dd>
                AI software that speaks with your customers, records what they
                say and starts the next approved step.
              </dd>
            </div>
            <div>
              <dt>Who it is for</dt>
              <dd>
                Distributors, wholesalers, brands, chit fund companies, schools
                and colleges, banks and growing businesses.
              </dd>
            </div>
            <div>
              <dt>Why it is different</dt>
              <dd>
                Your own records decide the facts. People keep the decisions.
                Work can begin with an Excel file.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="band" id="products">
        <div className="wrap">
          <SectionHead
            title="Choose the product for your business"
            text="Three AI agents for everyday customer work, and four solutions built around an industry."
          />
          <ProductBento />
        </div>
      </section>

      <section className="band blue">
        <div className="wrap split">
          <SectionHead
            title="Clear, published pricing"
            text="Marketing, Ordering and Collection Intelligence have a monthly subscription and a prepaid wallet for AI calling. Enterprise solutions are priced for each organisation."
          />
          <div className="btns col">
            <ActionLink href="/pricing" kind="light">
              See pricing
            </ActionLink>
            <Link className="btn line inv" href="/contact?type=demo">
              Book a demo
            </Link>
          </div>
        </div>
      </section>

      <section className="band" id="software">
        <div className="wrap">
          <SectionHead
            title="See the software"
            text="Product screens with demonstration data. Choose a product."
          />
          <ScreenGallery
            screens={HOME_SCREENS}
            note="Names, amounts and results are examples. Calls shown are simulated, and screens may differ in your account."
          />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="How RIA works"
            text="The products share this approach. The steps used depend on the product and your setup."
          />
          <ol className="steps six">
            {WORKFLOW_STEPS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="Built around the way your industry works" />
          <ul className="ind-grid">
            {INDUSTRIES.map((industry) => (
              <li key={industry.id}>
                <Link className="glow" href={`/industries#${industry.id}`}>
                  <IndustryScene
                    name={industry.scene}
                    label={`${industry.title} illustration`}
                  />
                  <strong>{industry.title}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band blue">
        <div className="wrap split">
          <SectionHead
            title="Already have software and customers? Add RIA."
            text="The RIA Connect Partner Alliance is for ERP, CRM, accounting and institutional software companies, consultants and regional partners."
          />
          <div className="btns col">
            <ActionLink href="/partners" kind="light">
              See partnership options
            </ActionLink>
            <Link
              className="btn line inv"
              href="/contact?type=partnership"
            >
              Contact our partnership team
            </Link>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
