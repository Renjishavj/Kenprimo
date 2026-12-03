
import React, { useState } from "react";
import { X } from "lucide-react";
import Logo from "./Logo";

const serviceGroups = [
  {
    title: "Brand",
    color: "#f04455",
    items: [
      "Brand Strategy",
      "Brand Design | Copy Writing",
      "Brand Positioning",
      "Rebranding",
      "Brand Marketing",
      "Brand Management",
      "Reputation Management"
    ]
  },
  {
    title: "Digital",
    color: "#2784c6",
    items: [
      "Web Design | Development",
      "Responsive Websites",
      "E-Commerce Website Design",
      "Mobile Apps Development",
      "Custom Web Application",
      "Domain Registration | Hosting",
      "Artificial Intelligence"
    ]
  },
  {
    title: "Marketing",
    color: "#54a84c",
    items: [
      "Marketing Strategy",
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Google Advertising",
      "Social Media Advertising",
      "Email Marketing | Automation",
      "Content Marketing"
    ]
  }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <>
      <header className="header">
        <div className="nav-shell">

          <Logo />

          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#work">Our Clients</a>
            <a href="#about">Company</a>
          </nav>

          {/* Three-line toggle button */}
          <button
            className={`menu-toggle ${open ? "active" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </header>

      {/* Full screen menu */}
      <div className={`mega-menu ${open ? "mega-menu-open" : ""}`}>

        {/* Left side - Services */}
        <div className="mega-menu-content">

          {serviceGroups.map((group) => (
            <div className="mega-service-column" key={group.title}>

              <h3>{group.title}</h3>

              <span
                className="mega-service-line"
                style={{ backgroundColor: group.color }}
              ></span>

              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <a href="#services" onClick={close}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Right side - Navigation panel */}
        <div className="mega-menu-sidebar">

          <button
            className="mega-close"
            onClick={close}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>

          <div className="mega-logo">
            <Logo />
          </div>

          <nav className="mega-navigation">
            <a href="#services" onClick={close}>Services</a>
            <a href="#work" onClick={close}>Our Clients</a>
            <a href="#about" onClick={close}>Company</a>
            <a href="#about" onClick={close}>Kenweb 360</a>
            <a href="#services" onClick={close}>Grow your Business</a>
            <a href="#contact" onClick={close}>Contact</a>
            <a href="#contact" onClick={close}>Blog</a>
          </nav>

          <div className="mega-contact">

            <a href="#contact" onClick={close}>
              LET'S TALK
            </a>

            <p>
              <a href="tel:+919946447766">
                CALL US NOW
              </a>

              <span>+91 99464 47766</span>
            </p>

          </div>

        </div>

      </div>
    </>
  );
}
