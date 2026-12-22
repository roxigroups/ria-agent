import { useSyncExternalStore } from "react";
import { NAV_ITEMS, GUIDES } from "../data/site.js";
import { PRODUCTS, getProductPath } from "../data/products.js";

const ALL_ROUTES = [
  ...NAV_ITEMS.map((item) => item.href),
  "/demo",
  "/agents",
  "/pricing",
  "/privacy",
  ...PRODUCTS.map((p) => getProductPath(p.slug)),
  ...GUIDES.map((g) => `/resources/${g.slug}`),
];

export const routeToHashKey = (path) =>
  path.split(/[?#]/)[0].slice(1).replaceAll("/", "-") || "home";

const HASH_KEY_MAP = new Map(
  ALL_ROUTES.map((route) => [routeToHashKey(route), route]),
);

function getInitialLocation() {
  if (typeof window === "undefined") {
    return { pathname: "/", search: "" };
  }
  const hashKey = location.hash.slice(1);
  if (hashKey && HASH_KEY_MAP.has(hashKey)) {
    const mapped = HASH_KEY_MAP.get(hashKey);
    return { pathname: mapped, search: location.search };
  }
  return { pathname: location.pathname || "/", search: location.search };
}

let currentState = getInitialLocation();
const listeners = new Set();
let pendingHash = "";

function scrollAfterNav() {
  setTimeout(() => {
    const target = pendingHash && document.getElementById(pendingHash);
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    pendingHash = "";
  }, 30);
}

function notify() {
  listeners.forEach((cb) => cb());
}

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    currentState = {
      pathname: location.pathname || "/",
      search: location.search,
    };
    notify();
    scrollAfterNav();
  });

  window.addEventListener("hashchange", () => {
    const mapped = HASH_KEY_MAP.get(location.hash.slice(1));
    if (mapped && mapped !== currentState.pathname) {
      currentState = { pathname: mapped, search: location.search };
      notify();
      scrollAfterNav();
    }
  });
}

export function navigate(to) {
  const [pathAndQuery, hashPart = ""] = to.split("#");
  const [rawPath, queryPart = ""] = pathAndQuery.split("?");
  const pathname = rawPath || "/";
  const search = queryPart ? `?${queryPart}` : "";
  pendingHash = hashPart;

  const fullUrl = `${pathname}${search}${hashPart ? `#${hashPart}` : ""}`;
  if (
    location.pathname !== pathname ||
    location.search !== search ||
    location.hash !== (hashPart ? `#${hashPart}` : "")
  ) {
    window.history.pushState(null, "", fullUrl);
  }

  currentState = { pathname, search };
  notify();
  scrollAfterNav();
}

export function usePathname() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => currentState.pathname,
    () => "/",
  );
}

export function useSearch() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => currentState.search,
    () => "",
  );
}

export function Link({ href, onClick, ...props }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
          e.preventDefault();
          navigate(href);
        }
      }}
    />
  );
}

export function JumpLink({ to, children, className }) {
  return (
    <a
      className={className}
      href={`#${to}`}
      onClick={(e) => {
        const target = document.getElementById(to);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
          });
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
      }}
    >
      {children}
    </a>
  );
}
