import Reveal from "./Reveal";
import React from "react";
export default function WhyUs() {
  return (
    <section className="why section-pad">
      <Reveal><p className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> The Kenprimo difference</p></Reveal>
      <div className="why-layout">
        <Reveal><h2>Curious minds.<br /><span>Clear purpose.</span><br />Better outcomes.</h2></Reveal>
        <Reveal className="why-right" delay={.12}>
          <p>We believe the best work happens when strategy and creativity work together. No off-the-shelf thinking. No unnecessary complexity. Just considered ideas, collaborative people and work that moves your business forward.</p>
          <div className="why-stats">
            <div><strong>01</strong><span>Think strategically</span></div>
            <div><strong>02</strong><span>Create purposefully</span></div>
            <div><strong>03</strong><span>Grow continuously</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
