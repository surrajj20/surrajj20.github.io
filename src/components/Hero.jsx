import Link from "next/link";
import { FaRegEnvelope } from "react-icons/fa6";
import { socialLinks } from "@/data/links";
import { heroIntro, profile, RESUME_URL } from "@/data/profile";
import { stack } from "@/data/skills";
import ExternalLink from "./ExternalLink";
import HeroBackdrop from "./HeroBackdrop";
import HeroCard from "./HeroCard";

const heroLinks = [
  { label: "Email", href: `mailto:${profile.email}`, icon: FaRegEnvelope },
  ...socialLinks,
];

function StackList({ hidden = false }) {
  return (
    <ul className="stack-list" aria-hidden={hidden || undefined}>
      {stack.map(({ name, icon: Icon }) => (
        <li className="stack-item" key={name}>
          <Icon aria-hidden="true" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction">
      <HeroBackdrop />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow" data-reveal>
            {profile.role}
          </p>
          <h1 className="hero-title" data-reveal>
            Suraj <span className="highlight">Sah</span>
          </h1>
          <p className="hero-description" data-reveal>
            {heroIntro}
          </p>
          <div className="hero-cta-row" data-reveal>
            <Link className="btn btn-dark ripple" href="/#experience">
              View my work experience <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <ExternalLink className="text-link" href={RESUME_URL}>
              Download resume <span aria-hidden="true">→</span>
            </ExternalLink>
          </div>
          <ul className="hero-socials" data-reveal aria-label="Social links">
            {heroLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <ExternalLink className="hero-social-link" href={href} aria-label={label} title={label}>
                  <Icon aria-hidden="true" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual" data-reveal>
          <div className="hero-card-frame">
            <HeroCard />
          </div>
        </div>
      </div>

      <div className="stack-strip" aria-label="Tech stack" role="region">
        <div className="stack-track">
          <StackList />
          <StackList hidden />
        </div>
      </div>
    </section>
  );
}
