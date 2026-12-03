import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import React from "react";
export default function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-shape"><div /><div /><div /></div>
      <Reveal className="contact-content">
        <p className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> Your next move starts here</p>
        <h2>Let's make<br /><span>something matter.</span></h2>
        <p>Have a challenge, an idea or just a question? We'd love to hear from you.</p>
        <a href="mailto:contact@kenprimo.com" className="button button-yellow">Start a conversation <ArrowUpRight size={17} /></a>
      </Reveal>
      
    </section>
  );
}
