
import React from "react";
import {
  Award,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

import Reveal from "./Reveal";

import goodfirms from "../Assets/top-digital-marketing-companies.svg";
import designrush from "../Assets/designrush.png";

const awards = [
  {
    image: goodfirms,
    name: "GoodFirms",
    rank: "#1",
    description: "Digital Marketing Company",
    
  },
  {
    image: designrush,
    name: "DesignRush",
    rank: "#1",
    description: "Digital Marketing Agency",
    
  },
];

export default function Awards() {
  return (
    <section className="recognition-section" id="awards">
      <div className="recognition-container">

        {/* Section heading */}
        <Reveal className="recognition-header">

          <div className="recognition-eyebrow">
            <span className="recognition-dot" />
            RECOGNITION & ACHIEVEMENTS
            <span className="recognition-line" />
            <span className="recognition-index">
              05 / RECOGNITION
            </span>
          </div>

          <div className="recognition-heading-content">

            <h2>
              Our work speaks.
              <br />
              <span>Recognition follows.</span>
            </h2>

            <p>
              Our commitment to creativity, innovation and
              meaningful results continues to earn recognition
              from leading industry platforms.
            </p>

          </div>
        </Reveal>

        {/* Recognition cards */}
        <div className="recognition-grid">

          {awards.map((award, index) => (
            <Reveal key={award.name} delay={index * 0.12}>

              <article className="recognition-card">

                <div className="recognition-card-top">
                 
                  <span className="recognition-card-number">
                    0{index + 1}
                  </span>
                </div>

                <div className="recognition-card-main">

                  <div className="recognition-logo">
                    <img
                      src={award.image}
                      alt={`${award.name} award`}
                    />
                  </div>

                  <div className="recognition-details">

                    <div className="recognition-rank">
                      <Sparkles size={15} />
                      <span>RANKED {award.rank}</span>
                    </div>

                    <h3>{award.name}</h3>

                    <p>{award.description}</p>

                  </div>

                  <div className="recognition-arrow">
                    <ArrowUpRight size={19} />
                  </div>

                </div>

               

              </article>

            </Reveal>
          ))}

        </div>

       

      </div>
    </section>
  );
}
