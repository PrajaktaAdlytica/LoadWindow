import React from "react";
import "./team.css";

const people = [
  {
    "name": "Veikko Rintaluoma",
    "role": "Facility Workflow Lead",
    "bio": "Maps where facility teams compare compute schedules with available power and cooling capacity.",
    "image": "/team-portraits/veikko-rintaluoma.jpg"
  },
  {
    "name": "Hani Aadan",
    "role": "Decision Systems Lead",
    "bio": "Defines how assumptions, evidence, and approval boundaries stay attached to a proposed load window.",
    "image": "/team-portraits/hani-aadan.jpg"
  },
  {
    "name": "Salla Korpela",
    "role": "Product Designer",
    "bio": "Designs event views that help reviewers trace a scheduling recommendation back to its sources and limits.",
    "image": "/team-portraits/salla-korpela.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-loadwindow" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Helsinki, Finland</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the LoadWindow team</Heading>
          <p>The perspectives behind LoadWindow’s work on flexible compute and human review.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
