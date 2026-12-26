import Link from "next/link";
import { FaMugHot } from "react-icons/fa6";
import { navLinks, socialLinks } from "@/data/links";
import { COFFEE_URL, profile } from "@/data/profile";
import ExternalLink from "./ExternalLink";

export default function Footer() {
  return (
    <footer id="footer" className="no-print">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <p className="footer-tagline">
              {profile.role} · {profile.tagline}
            </p>
            <ul className="footer-socials" aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <ExternalLink href={href} aria-label={label} title={label}>
                    <Icon aria-hidden="true" />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <ul className="footer-links">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <Link href={`/#${id}`}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-coffee">
          <p>If you like my work and efforts, please consider buying me a coffee.</p>
          <ExternalLink className="btn btn-primary btn-sm" href={COFFEE_URL}>
            <FaMugHot aria-hidden="true" /> Buy me a coffee
          </ExternalLink>
        </div>

        {/* Decorative: each letter lifts under the mouse */}
        <p className="footer-wordmark" aria-hidden="true">
          {[...profile.name].map((letter, index) => (
            <span key={index}>{letter === " " ? "\u00a0" : letter}</span>
          ))}
        </p>

        <p className="footer-copy">
          © {new Date().getFullYear()} {profile.name}. Thanks for stopping by.
        </p>
      </div>
    </footer>
  );
}
