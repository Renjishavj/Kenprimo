import React from "react";

export default function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="#home" aria-label="Kenprimo home">
      <svg className="logo-mark" viewBox="0 0 48 56" role="img" aria-label="Kenprimo mark">
        <polygon points="3,18 43,0 29,20" fill="#f5b82e" />
        <polygon points="3,18 29,20 3,31" fill="#2784c6" />
        <polygon points="29,20 43,0 43,30" fill="#54a84c" />
        <polygon points="3,31 43,30 43,55" fill="#d72d35" />
      </svg>
      <span>KENPRIMO</span>
    </a>
  );
}
