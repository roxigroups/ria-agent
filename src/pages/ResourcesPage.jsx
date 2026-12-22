import { GLOSSARY, GUIDES } from "../data/site.js";
import { PRODUCTS, getProductPath } from "../data/products.js";
import { Link } from "../utils/router.jsx";
import { CallToAction, FaqList, PageHero, SectionHead } from "../components/Buttons.jsx";
import { Icon } from "../components/Icon.jsx";

export function ResourcesPage() {
  return (
    <>
      <PageHero
        title="Plain answers before you decide"
        text="Short guides, common questions and the words you may hear when people talk about AI and business workflows."
      />
      <section className="band">
        <div className="wrap">
          <SectionHead title="Guides" />
          <ul className="guides">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/resources/${guide.slug}`}>
                  <strong>{guide.title}</strong>
                  <span>{guide.intro}</span>
                  <b>Read the guide</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint" id="questions">
        <div className="wrap">
          <SectionHead title="Questions by product" />
          {PRODUCTS.map((product) => (
            <details key={product.slug} className="faq-group">
              <summary>
                {product.name}
                <Icon name="down" size={22} />
              </summary>
              <FaqList items={product.faqs} />
              <p>
                <Link href={getProductPath(product.slug)}>
                  Go to {product.name}
                </Link>
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap split start">
          <SectionHead title="Words explained" />
          <dl className="gloss">
            {GLOSSARY.map(([term, desc]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
