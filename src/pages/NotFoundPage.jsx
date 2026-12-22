import { ActionLink, PageHero } from "../components/Buttons.jsx";

export function NotFoundPage() {
  return (
    <PageHero
      title="This page is not here"
      text="The address may have changed. Start from the products, or tell us what you were looking for."
    >
      <ActionLink href="/products" kind="light">
        See products
      </ActionLink>
    </PageHero>
  );
}
