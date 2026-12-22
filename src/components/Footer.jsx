import {
  BRAND,
  CONTACTS,
  ROXY_GROUP_URL,
  SOCIAL_LINKS,
} from "../data/site.js";
import { PRODUCTS, PRODUCT_FAMILIES, getProductPath } from "../data/products.js";
import { assetUrl } from "../utils/assets.js";
import { Link } from "../utils/router.jsx";
import { Icon } from "./Icon.jsx";

const COMPANY_LINKS = [
  ["Agents", "/agents"],
  ["Industries", "/industries"],
  ["Platform", "/platform"],
  ["Solutions", "/solutions"],
  ["Integrations", "/integrations"],
  ["Pricing", "/pricing"],
  ["Global", "/global"],
  ["Partners", "/partners"],
  ["Resources", "/resources"],
  ["About", "/about"],
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <div className="logo-tile">
              <Link href="/" aria-label="RIA home">
                <img
                  src={assetUrl("/images/ria-logo.webp")}
                  width={640}
                  height={413}
                  alt="RIA – Roxy Intelligent AI"
                  loading="lazy"
                />
              </Link>
              <a
                href={ROXY_GROUP_URL}
                target="_blank"
                rel="noopener"
                aria-label="Roxy Group website, opens in a new tab"
              >
                <img
                  src={assetUrl("/images/roxy-group-logo.webp")}
                  width={480}
                  height={525}
                  alt="Roxy Group"
                  loading="lazy"
                />
              </a>
            </div>
            <p>{BRAND.verbs}</p>
            <p>
              An AI technology initiative of{" "}
              <a href={ROXY_GROUP_URL} target="_blank" rel="noopener">
                Roxy Group
              </a>
              .
            </p>
          </div>

          {["agent", "enterprise"].map((family) => (
            <nav key={family} aria-label={PRODUCT_FAMILIES[family].name}>
              <h2>{PRODUCT_FAMILIES[family].name}</h2>
              <ul>
                {PRODUCTS.filter((p) => p.family === family).map((product) => (
                  <li key={product.slug}>
                    <Link href={getProductPath(product.slug)}>
                      {product.name.replace("RIA ", "")}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {COMPANY_LINKS.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={CONTACTS.tel}>{CONTACTS.phone}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACTS.business}`}>{CONTACTS.business}</a>
              </li>
              <li>
                <a href={CONTACTS.map} target="_blank" rel="noopener">
                  Office location
                </a>
              </li>
              <li>
                <Link href="/contact">All contacts</Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="foot-msg">{BRAND.closing}</p>

        <div className="foot-end">
          <p>
            © 2026 Roxy Distributors LLP.{" "}
            <Link href="/privacy">Privacy notice</Link>
          </p>
          <ul className="social">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`RIA on ${item.name}, opens in a new tab`}
                >
                  <Icon name={item.name} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
