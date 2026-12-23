import { useEffect } from "react";
import { BRAND, GUIDES, NAV_ITEMS } from "./data/site.js";
import { getProductBySlug } from "./data/products.js";
import { usePathname } from "./utils/router.jsx";
import { AmbientBackground } from "./components/AmbientBackground.jsx";
import { ArtObserver } from "./components/ArtObserver.jsx";
import { Footer } from "./components/Footer.jsx";
import { Header } from "./components/Header.jsx";
import { RiaVoiceCallModal } from "./components/RiaVoiceCallModal.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { AgentsPage } from "./pages/AgentsPage.jsx";
import { ContactPage } from "./pages/ContactPage.jsx";
import { DemoPage } from "./pages/DemoPage.jsx";
import { GlobalPage } from "./pages/GlobalPage.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { IndustriesPage } from "./pages/IndustriesPage.jsx";
import { IntegrationsPage } from "./pages/IntegrationsPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";
import { PartnersPage } from "./pages/PartnersPage.jsx";
import { PlatformPage } from "./pages/PlatformPage.jsx";
import { PricingPage } from "./pages/PricingPage.jsx";
import { PrivacyPage } from "./pages/PrivacyPage.jsx";
import { ProductDetailPage } from "./pages/ProductDetailPage.jsx";
import { ProductsPage } from "./pages/ProductsPage.jsx";
import { ResourceDetailPage } from "./pages/ResourceDetailPage.jsx";
import { ResourcesPage } from "./pages/ResourcesPage.jsx";
import { SolutionsPage } from "./pages/SolutionsPage.jsx";

const STATIC_ROUTES = {
  "/": HomePage,
  "/products": ProductsPage,
  "/industries": IndustriesPage,
  "/platform": PlatformPage,
  "/solutions": SolutionsPage,
  "/integrations": IntegrationsPage,
  "/global": GlobalPage,
  "/partners": PartnersPage,
  "/resources": ResourcesPage,
  "/about": AboutPage,
  "/agents": AgentsPage,
  "/contact": ContactPage,
  "/demo": DemoPage,
  "/pricing": PricingPage,
  "/privacy": PrivacyPage,
};

export function App() {
  const pathname = usePathname();
  const StaticPage = STATIC_ROUTES[pathname];
  const product = pathname.startsWith("/products/")
    ? getProductBySlug(pathname.slice(10))
    : undefined;
  const guide = pathname.startsWith("/resources/")
    ? GUIDES.find((g) => g.slug === pathname.slice(11))
    : undefined;

  useEffect(() => {
    if (pathname === "/") {
      document.title = BRAND.full;
      return;
    }
    const label =
      product?.name ??
      guide?.title ??
      NAV_ITEMS.find((item) => item.href === pathname)?.label ??
      (pathname === "/demo"
        ? "Experience RIA"
        : pathname === "/pricing"
          ? "Pricing"
          : pathname === "/privacy"
            ? "Privacy notice"
            : "RIA");
    document.title = `${label} – ${BRAND.full}`;
  }, [pathname, product, guide]);

  return (
    <>
      <AmbientBackground />
      <ArtObserver />
      <Header />
      <main id="main" tabIndex={-1} className="page" key={pathname}>
        {product ? (
          <ProductDetailPage product={product} />
        ) : pathname.startsWith("/resources/") ? (
          <ResourceDetailPage slug={pathname.slice(11)} />
        ) : StaticPage ? (
          <StaticPage />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
      <RiaVoiceCallModal />
    </>
  );
}
