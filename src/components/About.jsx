import Link from "next/link";
import { bio, profile, services, stats } from "@/data/profile";
import CountUp from "./CountUp";
import ExternalLink from "./ExternalLink";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <div className="about-inner">
          <div>
            <p className="section-eyebrow" data-reveal>
              About
            </p>
            <h2 className="section-title" id="about-title" data-reveal>
              {profile.role}.
            </h2>
            <div className="about-bio" data-reveal>
              {bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div className="about-stat card" key={stat.label} data-reveal style={{ "--reveal-index": index }}>
                <p className="about-stat-value">
                  <CountUp value={stat.value} />
                </p>
                <p className="about-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <ul className="service-grid">
          {services.map(({ title, href, icon: Icon }, index) => {
            const Anchor = href.startsWith("/") ? Link : ExternalLink;
            return (
              <li key={title} data-reveal style={{ "--reveal-index": index }}>
                <Anchor className="service-card card card-interactive" href={href}>
                  <span className="icon-tile">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="service-title">{title}</span>
                  <span className="service-arrow" aria-hidden="true">→</span>
                </Anchor>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
