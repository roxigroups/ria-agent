import {
  PRODUCTS,
  PRODUCT_FAMILIES,
  getProductPath,
} from "../data/products.js";
import { Link } from "../utils/router.jsx";
import { ProductArt } from "./ProductArt.jsx";

export function ProductBento({ level = "h3" }) {
  const Heading = level;
  return (
    <div className="bento">
      {["agent", "enterprise"].map((family) => (
        <div key={family} className={`b-group ${family}`}>
          <div className="b-head">
            <Heading>{PRODUCT_FAMILIES[family].name}</Heading>
            <p>{PRODUCT_FAMILIES[family].line}</p>
          </div>
          <ul>
            {PRODUCTS.filter((p) => p.family === family).map((product) => (
              <li key={product.slug}>
                <Link href={getProductPath(product.slug)} className="b-card glow">
                  <ProductArt slug={product.slug} />
                  <strong>{product.name}</strong>
                  <span>{product.summary}</span>
                  {product.cardNote && (
                    <span className="pnote">{product.cardNote}</span>
                  )}
                  <span className="pout">{product.outcome}</span>
                  <span className="pgo">Explore product</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
