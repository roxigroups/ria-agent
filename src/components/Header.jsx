import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS, ROXY_GROUP_URL } from "../data/site.js";
import { PRODUCTS, PRODUCT_FAMILIES, getProductPath } from "../data/products.js";
import { assetUrl } from "../utils/assets.js";
import { Link, usePathname } from "../utils/router.jsx";
import { TalkToRiaButton } from "./Buttons.jsx";
import { Icon, iconForSlug } from "./Icon.jsx";

export function Header() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMenuOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (!megaRef.current?.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    addEventListener("keydown", onKeyDown);
    addEventListener("click", onClickOutside);
    return () => {
      removeEventListener("keydown", onKeyDown);
      removeEventListener("click", onClickOutside);
    };
  }, []);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={menuOpen ? "top open" : "top"}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap top-in">
        <div className="logos">
          <Link href="/" aria-label="RIA home">
            <img
              src={assetUrl("/images/ria-logo.webp")}
              width={640}
              height={413}
              alt="RIA – Roxy Intelligent AI"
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
              alt="Roxy Group – We Deliver What We Commit"
            />
          </a>
        </div>

        <nav id="site-nav" aria-label="Main">
          <ul>
            {NAV_ITEMS.map((item) =>
              item.label === "Products" ? (
                <li key={item.href} ref={megaRef} className="has-mega">
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    className={isActive(item.href) ? "cur" : ""}
                    onClick={() => setMegaOpen(!megaOpen)}
                  >
                    Products
                    <Icon name="down" size={16} />
                  </button>
                  <div className="mega" hidden={!megaOpen}>
                    {["agent", "enterprise"].map((family) => (
                      <div key={family}>
                        <p>{PRODUCT_FAMILIES[family].name}</p>
                        <ul>
                          {PRODUCTS.filter((p) => p.family === family).map(
                            (product) => (
                              <li key={product.slug}>
                                <Link
                                  href={getProductPath(product.slug)}
                                  onClick={() => {
                                    setMegaOpen(false);
                                    setMenuOpen(false);
                                  }}
                                >
                                  <Icon
                                    name={iconForSlug(product.slug)}
                                    size={20}
                                  />
                                  {product.name.replace("RIA ", "")}
                                </Link>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    ))}
                    <Link
                      className="mega-all"
                      href="/products"
                      onClick={() => setMegaOpen(false)}
                    >
                      All products and the product finder
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive(item.href) ? "cur" : ""}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="nav-actions">
            <Link className="btn line" href="/products">
              Explore products
            </Link>
            <Link className="btn line" href="/demo">
              Experience RIA
            </Link>
            <Link className="btn line" href="/partners">
              Partner with us
            </Link>
            <TalkToRiaButton>Talk to RIA</TalkToRiaButton>
          </div>
        </nav>

        <Link className="btn solid book" href="/contact?type=demo">
          Book a demo
        </Link>

        <button
          type="button"
          className="ib burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
