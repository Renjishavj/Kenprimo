
import React, { useState } from "react";
import {
  FaComments,
  FaTimes,
  FaPaperPlane
} from "react-icons/fa";

import { useEffect } from "react";

export default function OfflineChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
const [isFooterVisible, setIsFooterVisible] = useState(false);

useEffect(() => {
  const footer = document.querySelector(".footer");

  if (!footer) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      setIsFooterVisible(entry.isIntersecting);
    },
    { threshold: 0.05 }
  );

  observer.observe(footer);

  return () => observer.disconnect();
}, []);
  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:info@kenprimo.com?subject=${subject}&body=${body}`;
  };

  return (
  <div className={`offline-chat ${isFooterVisible ? "footer-visible" : ""}`}>

      {/* Always visible chat teaser */}
      {!isOpen && (
        <button
          className="chat-teaser"
          onClick={() => setIsOpen(true)}
          aria-label="Leave us a message"
        >
          <span className="chat-toggle">
            <FaComments />
          </span>

          <span className="chat-teaser-text">
            <strong>We're offline</strong>
            <small>Leave a message</small>
          </span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="chat-window">

          <div className="chat-header">
            <div>
              <h4>We're offline</h4>
              <p>Leave a message</p>
            </div>

            <button
              className="chat-close"
              onClick={() => setIsOpen(false)}
            >
              <FaTimes />
            </button>
          </div>

          <div className="chat-body">
            <p className="chat-description">
              Thanks for reaching out! Leave us a message
              and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <textarea
                placeholder="How can we help you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="4"
              />

              <button type="submit" className="chat-submit">
                Send Message <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
