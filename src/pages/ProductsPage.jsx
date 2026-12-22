import { PRODUCT_COMPARISONS, getProductBySlug } from "../data/products.js";
import { CallToAction, PageHero, SectionHead } from "../components/Buttons.jsx";
import { ProductBento } from "../components/ProductBento.jsx";
import { ProductFinder } from "../components/ProductFinder.jsx";

export function ProductsPage() {
  return (
    <>
      <PageHero
        title="Seven products on one platform"
        text="Choose the one that solves today’s problem. Add another when you need it."
      />
      <section className="band">
        <div className="wrap">
          <ProductBento level="h2" />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Find the right AI solution for your business"
            text="Four questions, then a suggestion."
          />
          <ProductFinder />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap">
          <SectionHead title="Products that are often confused" />
          <dl className="vs">
            {PRODUCT_COMPARISONS.map((pair) => (
              <div key={pair.pair.join()}>
                <dt>
                  {pair.pair.map((slug) => getProductBySlug(slug).short).join(" or ")}
                </dt>
                <dd>{pair.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
