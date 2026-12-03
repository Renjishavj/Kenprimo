
import React from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope
} from "react-icons/fa";


export default function FloatingContacts() {
  const phone = "+919946447766";

  return (
    <div className="floating-contacts">

      {/* Phone */}
      <a href={`tel:${phone}`} className="floating-btn phone">
        <span className="floating-icon">
          <FaPhoneAlt />
        </span>
        <span className="floating-label">
          +91 99464 47766
        </span>
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${phone.replace("+", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn whatsapp"
      >
        <span className="floating-icon">
          <FaWhatsapp />
        </span>
        <span className="floating-label">
          +91 99464 47766
        </span>
      </a>

      {/* Email */}
      <a
        href="mailto:info@kenprimo.com"
        className="floating-btn email"
      >
        <span className="floating-icon">
          <FaEnvelope />
        </span>
        <span className="floating-label">
          Let's talk
        </span>
      </a>

    </div>
  );
}
