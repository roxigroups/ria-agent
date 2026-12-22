import { CONTACTS } from "../data/site.js";
import { getProductBySlug, getProductPath } from "../data/products.js";
import { STATUS_INFO } from "../utils/enquiry.js";
import { Link } from "../utils/router.jsx";
import { Icon, iconForSlug } from "./Icon.jsx";
import { RiaRobot } from "./RiaRobot.jsx";

export function openRiaChat() {
  window.dispatchEvent(new Event("ria:open"));
}

export function TalkToRiaButton({ className = "btn line", children }) {
  return (
    <button type="button" className={className} onClick={openRiaChat}>
      {children}
    </button>
  );
}

export function ActionLink({ href, children, kind = "solid" }) {
  return (
    <Link className={`btn ${kind}`} href={href}>
      {children}
    </Link>
  );
}

export function SectionHead({ title, text, as: Heading = "h2" }) {
  return (
    <div className="head">
      <Heading>{title}</Heading>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({ title, text, children }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-in">
        <div>
          <h1>{title}</h1>
          <p className="lede">{text}</p>
        </div>
        {children && <div className="page-hero-side">{children}</div>}
      </div>
    </section>
  );
}

export function ProductLinks({ slugs }) {
  return (
    <ul className="plinks">
      {slugs.map((slug) => {
        const product = getProductBySlug(slug);
        return (
          <li key={slug}>
            <Link href={getProductPath(slug)}>
              <Icon name={iconForSlug(slug)} size={22} />
              <span>{product.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function StatusBadge({ s }) {
  const tone = s === "Standard" ? "std" : s === "Planned" ? "prop" : "ass";
  return <span className={`status ${tone}`}>{s}</span>;
}

export function ReadinessBadge({ s }) {
  const tone = {
    available: "std",
    configured: "conf",
    assessed: "ass",
    planned: "prop",
  }[s];
  return <span className={`status ${tone}`}>{STATUS_INFO[s].label}</span>;
}

export function FaqList({ items }) {
  return (
    <div className="faqs">
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            {item.q}
            <Icon name="down" size={20} />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CallToAction({
  title = "Let’s make your business AI-ready.",
  text = "Tell us about one problem. We will show you which product fits and what is needed to begin.",
  product,
  actions,
}) {
  const productParam = product ? `&product=${product}` : "";
  return (
    <section className="cta">
      <div className="wrap cta-in">
        <RiaRobot alt="" />
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="btns">
            {actions ?? (
              <>
                <ActionLink
                  href={`/contact?type=demo${productParam}`}
                  kind="light"
                >
                  Book a demo
                </ActionLink>
                {product ? (
                  <Link
                    className="btn line inv"
                    href={`/contact?type=commercial${productParam}`}
                  >
                    Contact sales
                  </Link>
                ) : (
                  <Link className="btn line inv" href="/pricing">
                    See pricing
                  </Link>
                )}
                <TalkToRiaButton className="btn line inv">
                  Talk to RIA
                </TalkToRiaButton>
              </>
            )}
          </div>
          <p className="cta-phone">
            Or call <a href={CONTACTS.tel}>{CONTACTS.phone}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
