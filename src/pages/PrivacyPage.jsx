import { CONTACTS } from "../data/site.js";
import { PRIVACY_CONFIG, getPrivacySections } from "../data/privacy.js";
import { PageHero } from "../components/Buttons.jsx";

export function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy notice"
        text="How this website handles the information you give us."
      />
      <article className="band">
        <div className="wrap read">
          {getPrivacySections(CONTACTS.phone).map((sec) => (
            <section key={sec.title}>
              <h2>{sec.title}</h2>
              <p>{sec.text}</p>
              {sec.points && (
                <ul className="dots">
                  {sec.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {PRIVACY_CONFIG.approvedOn && (
            <p className="note">Last updated: {PRIVACY_CONFIG.approvedOn}</p>
          )}
        </div>
      </article>
    </>
  );
}
