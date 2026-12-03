
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const brandServices = [
  "Brand Strategy",
  "Brand Design | Copy Writing",
  "Brand Positioning",
  "Rebranding",
  "Brand Marketing",
  "Brand Management",
  "Reputation Management"
];

export default function Intro() {
  return (
    <section className="intro-section" id="about">

      <div className="intro-container">

        <Reveal>
          <div className="intro-topline">
            <div className="intro-eyebrow">
              <span className="intro-dot"></span>
              OUR APPROACH
            </div>

           
          </div>
        </Reveal>

        <div className="intro-layout">

          {/* LEFT: BRAND INTRODUCTION */}
          <Reveal className="intro-left">

            <span className="intro-small-heading">
              BUILDING BRANDS WITH PURPOSE
            </span>

            <h2 className="intro-heading">
             “From label to brand, with care.”
            </h2>

            <div className="intro-copy">

              <p className="intro-lead">
                We set out to solve your brand problems
                by putting care at the heart of your
                business, and doing it systematically.
              </p>

              <p>
                We blend strategy, design & technology
                to co-create brands that are both
                brilliant and beautiful. Our brand
                strategies, identities and packaging
                will help you win and stand out from
                competition.
              </p>

            </div>

            <a href="#contact" className="intro-link">
              <span>LET'S BUILD YOUR BRAND</span>

              <span className="intro-link-arrow">
                <ArrowUpRight size={19} />
              </span>
            </a>

          </Reveal>


          {/* RIGHT: BRAND SERVICES */}
          <Reveal className="intro-right" delay={0.15}>

            <div className="intro-right-heading">
              <span>WHAT WE DO</span>
              <span>07 SERVICES</span>
            </div>

            <div className="intro-pillars">

              {brandServices.map((service, index) => (
                <a
                  href="#contact"
                  className="intro-pillar"
                  key={service}
                >

                  <span className="pillar-number">
                    0{index + 1}
                  </span>

                  <h3>{service}</h3>

                  <span className="pillar-arrow">
                    <ArrowUpRight size={19} />
                  </span>

                </a>
              ))}

            </div>

            <div className="intro-bottom-note">
              <span className="intro-bottom-dot"></span>
              STRATEGY. IDENTITY. GROWTH.
            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
}
