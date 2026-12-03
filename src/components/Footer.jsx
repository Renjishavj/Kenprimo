
import React from "react";
import {
  Instagram,
  Linkedin,
  Facebook,
  Phone,
  Mail,
  MapPin,
  ArrowUp
} from "lucide-react";

import pop from "../Assets/poppins-logo.jpg"

export default function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        {/* Main contact section */}
        <div className="footer-contact">

          <h2>Let's Connect</h2>

          <span className="footer-heading-line"></span>

          {/* Office locations */}
          <div className="footer-locations">
            <span className="active">India</span>
            <i></i>
            <span>UAE</span>
            <i></i>
            <span>Malaysia</span>
            <i></i>
            <span>Singapore</span>
            <i></i>
            <span>UK</span>
          </div>

          {/* Contact details */}
          <div className="footer-details">

            <a
              href="https://maps.google.com/?q=43%2F2781+SRM+Road+Cochin+Kerala+India"
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} />
              <span>
                43/2781 (B), SRM Road, Cochin -18, Kerala, India
              </span>
            </a>

            <a href="tel:+919946937766">
              <Phone size={16} />
              <span>+91 9946937766</span>
            </a>

            <a href="tel:+919946447766">
              <Phone size={16} />
              <span>+91 9946447766</span>
            </a>

            <a href="mailto:contact@kenprimo.com">
              <Mail size={17} />
              <span>contact@kenprimo.com</span>
            </a>

          </div>

          {/* Social links */}
          <div className="footer-socials">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <Instagram size={19} />
            </a>

            <a href="https://www.linkedin.com/" aria-label="LinkedIn">
              <Linkedin size={19} />
            </a>

            <a href="https://www.facebook.com/" aria-label="Facebook">
              <Facebook size={19} />
            </a>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">

          <span className="footer-copyright">
            Copyright © {new Date().getFullYear()} Kenprimo Techno Solutions
          </span>

          <div className="footer-partner">
            <span>Associate Partner:</span>
            <img src={pop} alt="" />
          </div>

          <div className="footer-legal">
            <a href="/privacy-policy">Privacy policy</a>
            <span>|</span>
            <a href="/terms-of-use">Terms of Use</a>
          </div>

        </div>

       

      </div>
    </footer>
  );
}
