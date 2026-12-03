
import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Monitor,
  ShoppingCart,
  Smartphone,
  Layers3,
  Server,
  Sparkles
} from "lucide-react";

import digital from "../Assets/digital.jpeg"

import Reveal from "./Reveal";

const digitalServices = [
  { title: "Web Design | Development", icon: Code2 },
  { title: "Responsive Websites", icon: Monitor },
  { title: "E-Commerce Website Design", icon: ShoppingCart },
  { title: "Mobile Apps Development", icon: Smartphone },
  { title: "Custom Web Application", icon: Layers3 },
  { title: "Domain Registration | Hosting", icon: Server },
  { title: "Artificial Intelligence", icon: Sparkles }
];

export default function Services() {
  return (
    <section className="digital-section" id="services">

     
      <Reveal className="digital-hero">

        <div className="digital-hero-background"    style={{
    backgroundImage: `url(${digital})`,
  }}
>
        

         

          <div className="digital-hero-copy">
            <div className="digital-hero-label">
              <span></span>
              DIGITAL
              <i></i>
            </div>

            <h1>
              Digital<span>.</span>
            </h1>

            <p>
              Strategy, design and technology
              <br />
              for real business growth.
            </p>
          </div>

          

        </div>
      </Reveal>

      {/* Content section */}
      <div className="digital-content">

        {/* Left description */}
        <Reveal className="digital-description">

          <div className="digital-label">
            <span className="digital-dot"></span>
            OUR DIGITAL APPROACH
            <span className="digital-label-line"></span>
          </div>

          <h2>
            We combine data insights with design thinking to build
            strategies and experiences that transform your business.
          </h2>

          <p>
            Quality digital experiences need a strategy driving them.
            We’ve helped countless clients draw actionable digital
            roadmaps, launch new websites, and create the apps and
            experiences that help them compete and win.
          </p>

          <a href="#contact" className="digital-cta">
            EXPLORE DIGITAL SERVICES
            <span>
              <ArrowUpRight size={19} />
            </span>
          </a>

        </Reveal>

        {/* Right service list */}
        <div className="digital-service-list">

          {digitalServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 0.06}>
                <a
                  href="#contact"
                  className="digital-service-item"
                >
                  <span className="digital-service-icon">
                    <Icon size={21} strokeWidth={1.6} />
                  </span>

                  <span className="digital-service-name">
                    {service.title}
                  </span>

                  <span className="digital-service-arrow">
                    <ArrowRight size={19} />
                  </span>
                </a>
              </Reveal>
            );
          })}

        </div>

      </div>

    </section>
  );
}
