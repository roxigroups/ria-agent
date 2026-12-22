import {
  PRODUCT_CUSTOMER_LABELS,
  PRODUCT_FAMILIES,
  getProductBySlug,
  getProductPath,
} from "../data/products.js";
import { formatINR, getPlanBySlug } from "../data/pricing.js";
import { STATUS_INFO } from "../utils/enquiry.js";
import { JumpLink, Link } from "../utils/router.jsx";
import {
  ActionLink,
  CallToAction,
  FaqList,
  ReadinessBadge,
  SectionHead,
  StatusBadge,
} from "../components/Buttons.jsx";
import { Icon, iconForSlug } from "../components/Icon.jsx";
import { ProductArt } from "../components/ProductArt.jsx";
import { ScreenGallery, ScreenImage } from "../components/ScreenGallery.jsx";
import { VoiceSamplePlayer } from "../components/VoiceSamplePlayer.jsx";
import { WorkflowLanes } from "../components/WorkflowLanes.jsx";

export function ProductDetailPage({ product }) {
  const pricingPlan = getPlanBySlug(product.slug);
  const isDistribution = product.slug === "distribution-intelligence";
  const stages = Object.keys(STATUS_INFO).filter((stage) =>
    product.features.some((f) => f.stage === stage),
  );

  const jumpLinks = [
    ["challenges", "Challenges"],
    ["customers", "Who it is for"],
    ["solution", "Solution"],
    ["features", "Features"],
    ["workflow", "Workflow"],
    ["conversation", "Sample call"],
    [
      "interface",
      product.screens.length && !isDistribution
        ? "Screens"
        : isDistribution
          ? "Concepts"
          : "Information",
    ],
    ["ai", "AI and limits"],
    ["controls", "Controls"],
    ["reports", "Reports"],
    ["integrations", "Integrations"],
    ["uses", "Uses"],
    ["deployment", "Getting started"],
    ["faq", "FAQ"],
  ];

  const ioGrid = (
    <div className="io">
      {[
        ["People who use it", product.roles],
        ["What you provide", product.inputs],
        ["What you receive", product.outputs],
      ].map(([label, items]) => (
        <div key={label}>
          <h3>{label}</h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <article className={`product ${product.family}`}>
      <section className="p-hero">
        <div className="wrap p-hero-in">
          <div>
            <p className="crumb">
              <Link href="/products">Products</Link>
              <span aria-hidden="true">/</span>
              {PRODUCT_FAMILIES[product.family].name}
            </p>
            <h1>
              <span className="pico">
                <Icon name={iconForSlug(product.slug)} size={30} />
              </span>
              {product.name}
            </h1>
            <p className="p-line">{product.headline}</p>
            <p className="lede">{product.value}</p>
            <div className="btns">
              <ActionLink
                href={`/contact?type=demo&product=${product.slug}`}
                kind="light"
              >
                {product.notice ? "Discuss this product" : "Explore a demo"}
              </ActionLink>
              <Link
                className="btn line inv"
                href={`/contact?type=commercial&product=${product.slug}`}
              >
                Request a consultation
              </Link>
            </div>
            <dl className="p-facts">
              <div>
                <dt>Made for</dt>
                <dd>{product.audience}</dd>
              </div>
              <div>
                <dt>Communication</dt>
                <dd>{product.direction}</dd>
              </div>
            </dl>
          </div>

          <div className="p-visual">
            {product.screens.length && !isDistribution ? (
              <figure className="frame">
                <ScreenImage screen={product.screens[0]} eager />
                <figcaption>
                  {product.screens[0].title}, shown with demonstration data
                </figcaption>
              </figure>
            ) : (
              <div className="art-box glow">
                <ProductArt slug={product.slug} />
              </div>
            )}
          </div>
        </div>
      </section>

      {product.notice && (
        <section className="notice">
          <div className="wrap">
            <Icon name="info" size={26} />
            <div>
              <h2>{product.notice.title}</h2>
              <p>{product.notice.text}</p>
            </div>
          </div>
        </section>
      )}

      <nav className="jump" aria-label="On this page">
        <div className="wrap">
          {jumpLinks.map(([id, label]) => (
            <JumpLink key={id} to={id}>
              {label}
            </JumpLink>
          ))}
        </div>
      </nav>

      <section className="band" id="challenges">
        <div className="wrap">
          <SectionHead title="Where the day goes wrong" />
          <ul className="probs">
            {product.challenges.map((ch) => (
              <li key={ch.title}>
                <h3>{ch.title}</h3>
                <p>{ch.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint" id="customers">
        <div className="wrap">
          <SectionHead
            title="Who it is for"
            text={`${product.audience}.`.replace("..", ".")}
          />
          <ul className="who">
            {product.customers.map((c) => (
              <li key={c.who}>
                <strong>{c.who}</strong>
                <p>{c.why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band blue" id="solution">
        <div className="wrap split">
          <SectionHead
            title="What RIA does about it"
            text={product.solution.lead}
          />
          <ul className="points">
            {product.solution.points.map((pt) => (
              <li key={pt.title}>
                <h3>{pt.title}</h3>
                <p>{pt.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" id="features">
        <div className="wrap">
          <SectionHead
            title="Features and modules"
            text="What each part does, how it operates, what it needs and the problem it solves."
          />
          <dl className="legend">
            {stages.map((stage) => (
              <div key={stage}>
                <dt>
                  <ReadinessBadge s={stage} />
                </dt>
                <dd>{STATUS_INFO[stage].text}</dd>
              </div>
            ))}
          </dl>

          <div className="feats">
            {product.features.map((feat) => {
              const screen =
                feat.screen && product.screens.find((s) => s.id === feat.screen);
              return (
                <section
                  key={feat.name}
                  className={screen ? "feat has" : "feat"}
                >
                  <div className="feat-h">
                    <h3>{feat.name}</h3>
                    <ReadinessBadge s={feat.stage} />
                  </div>
                  <div className="feat-b">
                    <p className="what">{feat.what}</p>
                    <dl>
                      <div>
                        <dt>How it operates</dt>
                        <dd>{feat.how}</dd>
                      </div>
                      <div>
                        <dt>Information it needs</dt>
                        <dd>{feat.needs}</dd>
                      </div>
                      <div>
                        <dt>Why it helps</dt>
                        <dd>{feat.benefit}</dd>
                      </div>
                    </dl>
                  </div>
                  {screen && (
                    <figure>
                      <ScreenImage screen={screen} />
                      <figcaption>
                        <strong>
                          {isDistribution
                            ? "Illustrative concept"
                            : screen.title}
                          .
                        </strong>{" "}
                        {screen.caption}
                      </figcaption>
                    </figure>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band tint" id="workflow">
        <div className="wrap">
          <SectionHead
            title="How the work moves"
            text="Select a step to see what happens, who does it and what is recorded."
          />
          <WorkflowLanes
            steps={product.workflow}
            customer={PRODUCT_CUSTOMER_LABELS[product.slug] ?? "Customer"}
          />
        </div>
      </section>

      <section className="band" id="conversation">
        <div className="wrap">
          <SectionHead
            title="Hear a sample conversation"
            text={
              product.notice
                ? "An example of how it is intended to work."
                : "Press play to follow the call and the record it creates."
            }
          />
          <VoiceSamplePlayer list={[product]} />
        </div>
      </section>

      <section className="band" id="interface">
        <div className="wrap">
          {product.screens.length ? (
            <>
              <SectionHead
                title={
                  isDistribution
                    ? "How it is planned to look"
                    : "Inside the product"
                }
                text={
                  isDistribution
                    ? "Concepts from the product presentation, to help you picture the result."
                    : "Choose a screen, read what it does below, or enlarge it."
                }
              />
              <ScreenGallery
                screens={product.screens}
                note={product.screenNote}
              />
              <div className="after-g">{ioGrid}</div>
            </>
          ) : (
            <>
              <SectionHead
                title="What people see and use"
                text="The people, information and results involved. We do not show screens here because they are agreed with each bank."
              />
              {ioGrid}
              <p>
                <ActionLink href={`/contact?type=demo&product=${product.slug}`}>
                  Discuss a banking use case
                </ActionLink>
              </p>
            </>
          )}
        </div>
      </section>

      <section className="band deep" id="ai">
        <div className="wrap split ai">
          <div>
            <SectionHead title="The intelligence inside" />
            <dl>
              {product.ai.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside>
            <h3>Limits we keep</h3>
            <ul>
              {product.limits.map((limit) => (
                <li key={limit}>
                  <Icon name="check" size={20} />
                  {limit}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="band" id="controls">
        <div className="wrap">
          <SectionHead
            title="Who decides what"
            text="RIA carries out approved work. These decisions stay with people or with your official records."
          />
          <div>
            <table className="ctl">
              <thead>
                <tr>
                  <th scope="col">Decision</th>
                  <th scope="col">Who decides</th>
                  <th scope="col">What RIA does</th>
                </tr>
              </thead>
              <tbody>
                {product.controls.map((row) => (
                  <tr key={row.decision}>
                    <th scope="row">{row.decision}</th>
                    <td data-l="Who decides">{row.owner}</td>
                    <td data-l="What RIA does">{row.ria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band tint" id="reports">
        <div className="wrap split start">
          <SectionHead
            title="Reports and monitoring"
            text="What managers can follow. Final columns and filters are agreed during setup."
          />
          <dl className="reports">
            {product.reports.map((rep) => (
              <div key={rep.name}>
                <dt>{rep.name}</dt>
                <dd>{rep.shows}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band" id="integrations">
        <div className="wrap">
          <SectionHead
            title="How it connects"
            text="Your system stays the official record. RIA reads what it needs, checks it, works on it and returns only agreed results."
          />
          <ol className="arch" aria-label="Integration architecture">
            {[
              ["Your systems", "Files, ERP, CRM or database"],
              ["Checks", "Format, duplicates, missing values"],
              ["RIA", "Rules, conversation, workflow"],
              ["Approval", "A person, where your rules ask for one"],
              ["Result", "Report, file or agreed update"],
            ].map(([title, desc]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{desc}</span>
              </li>
            ))}
          </ol>
          <p className="note gap">
            Standard is part of normal setup. Assessed means we review your
            system first. Planned means it is not built.
          </p>
          <ul className="ints">
            {product.integrations.map((intg) => (
              <li key={intg.name}>
                <strong>{intg.name}</strong>
                <p>{intg.detail}</p>
                <StatusBadge s={intg.status} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint" id="uses">
        <div className="wrap">
          <SectionHead title="In real situations" />
          <div className="scens">
            {product.scenarios.map((sc) => (
              <section key={sc.title}>
                <h3>{sc.title}</h3>
                <p>{sc.situation}</p>
                <h4>RIA’s part</h4>
                <p>{sc.action}</p>
                <h4>What changes</h4>
                <p>{sc.result}</p>
              </section>
            ))}
          </div>

          <div className="outs">
            <h3>What you can expect</h3>
            <ul>
              {product.outcomes.map((outcome) => (
                <li key={outcome}>
                  <Icon name="check" size={22} />
                  {outcome}
                </li>
              ))}
            </ul>
            <p className="note">
              Results depend on your data, customers and process. We agree on
              measures before a pilot and do not promise a percentage in
              advance.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="deployment">
        <div className="wrap">
          <SectionHead
            title="Getting started and deployment"
            text={product.deployment}
          />
          <ol className="steps">
            {product.implementation.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="two start">
            <div>
              <h3>What we need from you</h3>
              <ul className="ticks">
                {product.youBring.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3>Where it runs</h3>
              <ul className="deploy">
                <li>
                  <strong>Cloud software</strong>
                  <StatusBadge
                    s={
                      isDistribution
                        ? "Planned"
                        : product.slug === "banking-intelligence"
                          ? "Assessed per customer"
                          : "Standard"
                    }
                  />
                </li>
                <li>
                  <strong>Dedicated cloud</strong>
                  <StatusBadge
                    s={isDistribution ? "Planned" : "Assessed per customer"}
                  />
                </li>
                <li>
                  <strong>Private deployment</strong>
                  <StatusBadge s="Assessed per customer" />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {pricingPlan ? (
        <section className="band blue" id="pricing">
          <div className="wrap split">
            <div>
              <SectionHead
                title="Pricing"
                text={`Launch offer: ${formatINR(
                  pricingPlan.launch,
                )} a month (regular ${formatINR(
                  pricingPlan.regular,
                )}). AI calling is ${formatINR(
                  pricingPlan.rate,
                )} per billable minute from a prepaid wallet, charged separately from the subscription.`}
              />
              <p className="note inv-note">
                Before applicable taxes. Use the calculator on the pricing page
                to estimate your monthly cost.
              </p>
            </div>
            <div className="btns col">
              <ActionLink href="/pricing" kind="light">
                See pricing
              </ActionLink>
              <Link
                className="btn line inv"
                href={`/contact?type=commercial&product=${product.slug}&plan=launch`}
              >
                Get Started
              </Link>
              <Link
                className="btn line inv"
                href={`/contact?type=demo&product=${product.slug}`}
              >
                Book a demo
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="band blue" id="pricing">
          <div className="wrap split">
            <SectionHead
              title="Pricing"
              text={`${product.name} is part of RIA Enterprise Intelligence. It is priced for each organisation, and we confirm the price in writing after a short discussion.`}
            />
            <div className="btns col">
              <ActionLink
                href={`/contact?type=commercial&product=${product.slug}`}
                kind="light"
              >
                Contact sales
              </ActionLink>
              <Link className="btn line inv" href="/pricing">
                See pricing
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="band" id="faq">
        <div className="wrap split start">
          <SectionHead title="Questions about this product" />
          <FaqList items={product.faqs} />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <SectionHead title="Works well with" />
          <ul className="rel">
            {product.related.map((rel) => {
              const relProduct = getProductBySlug(rel.slug);
              return (
                <li key={rel.slug}>
                  <Link href={getProductPath(rel.slug)}>
                    <span className="pico">
                      <Icon name={iconForSlug(rel.slug)} size={26} />
                    </span>
                    <span>
                      <strong>{relProduct.name}</strong>
                      <span>{rel.why}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CallToAction
        title={
          product.notice
            ? `Discuss ${product.name} with our team.`
            : `See ${product.name} with your own workflow.`
        }
        text="Bring one real example. We will walk through it together."
        product={product.slug}
      />
    </article>
  );
}
