import { INDUSTRIES } from "../data/site.js";
import { JumpLink } from "../utils/router.jsx";
import { CallToAction, PageHero, ProductLinks } from "../components/Buttons.jsx";
import { Icon } from "../components/Icon.jsx";
import { IndustryScene } from "../components/IndustryScene.jsx";

export function IndustriesPage() {
  return (
    <>
      <PageHero
        title="AI that fits the work of your industry"
        text="The conversation in a warehouse is different from the one in a school office. RIA is set up for the work in front of you."
      />
      <nav className="jump" aria-label="Industries">
        <div className="wrap">
          {INDUSTRIES.map((industry) => (
            <JumpLink key={industry.id} to={industry.id}>
              {industry.title}
            </JumpLink>
          ))}
        </div>
      </nav>
      <div className="wrap inds">
        {INDUSTRIES.map((industry) => (
          <section key={industry.id} id={industry.id}>
            <div className="ind-pic">
              <IndustryScene
                name={industry.scene}
                label={`${industry.title} illustration`}
              />
            </div>
            <div>
              <h2>{industry.title}</h2>
              <p className="lede">{industry.text}</p>
              <ul className="ticks">
                {industry.needs.map((need) => (
                  <li key={need}>
                    <Icon name="check" size={20} />
                    {need}
                  </li>
                ))}
              </ul>
              <ProductLinks slugs={industry.products} />
            </div>
          </section>
        ))}
      </div>
      <CallToAction />
    </>
  );
}
