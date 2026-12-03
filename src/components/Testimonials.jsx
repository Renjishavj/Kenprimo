
import React from "react";
import { Quote, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import jaiProfile from "../Assets/jai_shankar.png";
import nadeerProfile from "../Assets/nadeer.png";


const testimonials = [
  {
    name: "Jai Shankar",
    role: "Ex-Navy Officer, India",
    company: "EXNAWA",
    image: jaiProfile,
    quote:
      "Your professionalism and attitude always made us comfortable dealing with your firm. All our expectations about our site could not have been achieved without your team's support."
  },
  {
    name: "Nadeer Ali",
    role: "HimatriX Middle East FZCO",
    company: "HIMATRIX",
    image: nadeerProfile,
    quote:
      "We are glad to be associated with Kenprimo, an ideal partner for our web marketing and designs. We successfully implemented our innovative CRM solutions with their support."
  }
];

export default function Testimonials() {
  return (
    <section className="testimonials section-pad" id="testimonials">

      <div className="testimonials-container">

        {/* Section heading */}
        <Reveal className="testimonials-heading">

          <div className="testimonials-eyebrow">
            <span className="eyebrow-dot" />
            CLIENT STORIES
            <span className="testimonials-heading-line" />
            <span className="testimonials-index">04 / TRUST</span>
          </div>

          <div className="testimonials-title-wrap">
            <h2>
              Good work speaks.
              <span> So do our clients.</span>
            </h2>

            <p>
              Real partnerships. Genuine experiences.
              Stories from the people we've had the pleasure
              of working with.
            </p>
          </div>

        </Reveal>

        {/* Testimonial cards */}
        <div className="quote-grid">

          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.12}>

              <article className="testimonial-card">

                <div className="testimonial-card-top">

                  <div className="testimonial-avatar">
  <img src={item.image} alt={item.name} />
</div>

                  <div className="testimonial-client">
                    <h3>{item.name}</h3>
                    <span>{item.role}</span>
                  </div>

                  <Quote className="testimonial-quote-icon" size={30} />

                </div>

                <div className="testimonial-divider" />

                <p className="testimonial-text">
                  {item.quote}
                </p>

                <div className="testimonial-card-footer">
                  <span className="testimonial-company">
                    {item.company}
                  </span>

                  <span className="testimonial-client-label">
                    CLIENT EXPERIENCE
                  </span>
                </div>

                <span className="testimonial-card-number">
                  0{index + 1}
                </span>

              </article>

            </Reveal>
          ))}

        </div>

      </div>

    </section>
  );
}
