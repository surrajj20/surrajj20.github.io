import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";

export default function Timeline({ id, className = "", eyebrow, title, items }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
        <div className="timeline">
          {items.map(({ title: name, href, subtitle, duration, location, icon: Icon, details }) => (
            <article className="timeline-entry" key={`${name}-${subtitle}`} data-reveal>
              <div className="timeline-meta">
                <span className="icon-tile">
                  <Icon aria-hidden="true" />
                </span>
                {duration && (
                  <p className="timeline-duration">
                    {duration}
                    {location && <span className="timeline-location">{location}</span>}
                  </p>
                )}
              </div>
              <div className="timeline-body">
                <p className="kicker">{subtitle}</p>
                <h3 className="timeline-title">
                  {href ? <ExternalLink href={href}>{name}</ExternalLink> : name}
                </h3>
                <ul className="timeline-details">
                  {details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
