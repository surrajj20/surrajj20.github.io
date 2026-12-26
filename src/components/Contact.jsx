import { FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { socialLinks } from "@/data/links";
import { profile } from "@/data/profile";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import ExternalLink from "./ExternalLink";

const email = { label: profile.email, href: `mailto:${profile.email}`, icon: FaEnvelope };
const channels = [email, ...socialLinks];

export default function Contact() {
  return (
    <section id="contact" className="section section-white" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <div>
          <p className="section-eyebrow" data-reveal>
            Contact
          </p>
          <h2 className="section-title" id="contact-title" data-reveal>
            Feel free to be <span className="highlight">in touch</span> with me!
          </h2>
          <p className="section-subtitle" data-reveal>
            If you have any opportunity for me or face any challenge where you need my help.
          </p>
          <ul className="contact-link-list" data-reveal>
            {channels.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <ExternalLink className="contact-link" href={href}>
                  <span className="contact-link-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="contact-link-label">{label}</span>
                  <span className="contact-link-go" aria-hidden="true">→</span>
                </ExternalLink>
                {href === email.href && <CopyEmail />}
              </li>
            ))}
            <li>
              <div className="contact-link">
                <span className="contact-link-icon">
                  <FaLocationDot aria-hidden="true" />
                </span>
                <span className="contact-link-label">{profile.location}</span>
              </div>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
