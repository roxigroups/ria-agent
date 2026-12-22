import { SOLUTIONS } from "../data/site.js";
import { CallToAction, PageHero, ProductLinks, SectionHead } from "../components/Buttons.jsx";
import { ProductFinder } from "../components/ProductFinder.jsx";

export function SolutionsPage() {
  return (
    <>
      <PageHero
        title="Start with the problem"
        text="You do not need to know which product to buy. Begin with the work that slows your team down."
      />
      <section className="band">
        <div className="wrap sols">
          {SOLUTIONS.map((sol) => (
            <section key={sol.title}>
              <h2>{sol.title}</h2>
              <p>{sol.text}</p>
              <ProductLinks slugs={sol.products} />
            </section>
          ))}
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead
            title="Still deciding?"
            text="The product finder takes four questions."
          />
          <ProductFinder />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <SectionHead
            title="A sensible way to begin"
            text="Keep the first project small enough to judge."
          />
          <ol className="path dark">
            <li>
              <strong>Choose one workflow</strong>
              <p>For example, invoices overdue by more than 15 days.</p>
            </li>
            <li>
              <strong>Agree on the measure</strong>
              <p>Use your current result as the starting point.</p>
            </li>
            <li>
              <strong>Run a limited pilot</strong>
              <p>Use a small list, approved wording and named contacts.</p>
            </li>
            <li>
              <strong>Review before expanding</strong>
              <p>Look at outcomes, complaints and staff feedback together.</p>
            </li>
          </ol>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
