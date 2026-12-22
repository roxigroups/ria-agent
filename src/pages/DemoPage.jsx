import { PRODUCTS, getProductBySlug } from "../data/products.js";
import {
  ActionLink,
  PageHero,
  ProductLinks,
  SectionHead,
  TalkToRiaButton,
} from "../components/Buttons.jsx";
import { RiaRobot } from "../components/RiaRobot.jsx";
import { VoiceSamplePlayer } from "../components/VoiceSamplePlayer.jsx";
import { WorkflowLanes } from "../components/WorkflowLanes.jsx";

export function DemoPage() {
  return (
    <>
      <PageHero
        title="Experience RIA"
        text="See how a product works, ask RIA a question or arrange a demonstration with our team."
      >
        <ActionLink href="/contact?type=demo" kind="light">
          Book a demo
        </ActionLink>
      </PageHero>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Listen to RIA at work"
            text="Choose a product and play a sample call."
          />
          <VoiceSamplePlayer list={PRODUCTS} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Follow a collection call from start to finish"
            text="Press play, or select any step."
          />
          <WorkflowLanes
            steps={getProductBySlug("collection-intelligence").workflow}
          />
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split">
          <div>
            <SectionHead
              title="Ask RIA about your business"
              text="The website assistant can explain products, suggest where to begin and pass your request to our team."
            />
            <TalkToRiaButton className="btn solid">
              Talk to RIA
            </TalkToRiaButton>
          </div>
          <RiaRobot className="side" />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            title="Product walkthroughs"
            text="Each product page has its own workflow and example conversation."
          />
          <ProductLinks slugs={PRODUCTS.map((p) => p.slug)} />
        </div>
      </section>
    </>
  );
}
