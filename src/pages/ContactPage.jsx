import { CONTACTS, SOCIAL_LINKS } from "../data/site.js";
import { PageHero, SectionHead } from "../components/Buttons.jsx";
import { EnquiryForm } from "../components/EnquiryForm.jsx";
import { Icon } from "../components/Icon.jsx";

const CONTACT_DESKS = [
  {
    t: "Business proposals and commercial enquiries",
    n: "Avala Varsha",
    r: "Business Associate – RIA",
    m: CONTACTS.business,
    d: "Business proposals, demonstrations, enterprise requirements, customer onboarding, and domestic or international enquiries.",
  },
  {
    t: "Strategic partnerships",
    n: "",
    r: "",
    m: CONTACTS.partnerships,
    d: "Software and channel partnerships, ERP integrations, technology alliances, international collaboration and the RIA Connect Partner Alliance.",
  },
  {
    t: "Internships and careers",
    n: "Gyan Vardhan Reddy Sangamreddy",
    r: "System Architect – RIA",
    m: CONTACTS.careers,
    d: "Internships, careers, software engineering and technical opportunities.",
  },
];

export function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to the right person"
        text="Choose a contact below or send the form. Your enquiry goes to the team responsible for it."
      />
      <section className="band">
        <div className="wrap desks">
          {CONTACT_DESKS.map((desk) => (
            <section key={desk.m}>
              <h2>{desk.t}</h2>
              {desk.n && (
                <p className="who-n">
                  <strong>{desk.n}</strong>
                  <br />
                  {desk.r}
                </p>
              )}
              <p>{desk.d}</p>
              <a href={`mailto:${desk.m}`}>{desk.m}</a>
            </section>
          ))}
        </div>
      </section>

      <section className="band tint" id="form">
        <div className="wrap split start">
          <div>
            <SectionHead
              title="Send an enquiry"
              text="Tell us what you would like to improve. A few sentences are enough."
            />
            <ul className="reach">
              <li>
                <Icon name="phone" />
                <a href={CONTACTS.tel}>{CONTACTS.phone}</a>
              </li>
              <li>
                <Icon name="pin" />
                <a href={CONTACTS.map} target="_blank" rel="noopener">
                  Open our office location
                </a>
              </li>
            </ul>
            <h3>Follow RIA</h3>
            <ul className="social dark">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${item.name}, opens in a new tab`}
                  >
                    <Icon name={item.name} size={20} />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
