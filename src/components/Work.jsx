
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "../data/content";

function ProjectCard({ project }) {
  return (
    <Reveal>
      <a
        href="#contact"
        className={`project-card ${project.className || ""}`}
      >
        <img
          src={project.image}
          alt={project.name}
          className="project-image"
        />

        <div className="project-overlay"></div>

        <div className="project-info">
          <h3>{project.name}</h3>

          <div className="project-hover-content">
            <span className="project-divider"></span>
            <p>{project.description}</p>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  const leftProjects = projects.filter(
    (_, index) => index % 2 === 0
  );

  const rightProjects = projects.filter(
    (_, index) => index % 2 !== 0
  );

  return (
    <section className="work section-pad" id="work">

      {/* Section Heading */}
      <Reveal className="section-heading work-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            our clients
          </p>

          <h2>
            Made to make
            <br />
            <span>an impression.</span>
          </h2>
        </div>

        <p className="section-aside">
          A selection of brands and experiences we've
          had the pleasure of working with.
        </p>
      </Reveal>

      {/* Two Column Project Layout */}
      <div className="project-grid">

        {/* Left Column */}
        <div className="project-column">
          {leftProjects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
            />
          ))}
        </div>

        {/* Right Column */}
        <div className="project-column">
          {rightProjects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
            />
          ))}
        </div>

      </div>

      {/* Work Footer */}
      <Reveal className="work-foot">
        <span>Have a project in mind?</span>

        <a href="#contact" className="text-link">
          Let's create something
          <ArrowUpRight size={17} />
        </a>
      </Reveal>

    </section>
  );
}
