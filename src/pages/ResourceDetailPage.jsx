import { GUIDES } from "../data/site.js";
import { Link } from "../utils/router.jsx";
import { CallToAction, PageHero } from "../components/Buttons.jsx";
import { NotFoundPage } from "./NotFoundPage.jsx";

export function ResourceDetailPage({ slug }) {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return <NotFoundPage />;

  return (
    <>
      <PageHero title={guide.title} text={guide.intro} />
      <article className="band">
        <div className="wrap read">
          {guide.sections.map((section) => (
            <section key={section.h}>
              <h2>{section.h}</h2>
              <p>{section.p}</p>
            </section>
          ))}
          <p>
            <Link href="/resources">All resources</Link>
          </p>
        </div>
      </article>
      <CallToAction />
    </>
  );
}
