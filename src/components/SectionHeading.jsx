export default function SectionHeading({ id, eyebrow, title, children, center = false, as: Tag = "h2" }) {
  return (
    <div className={`section-heading${center ? " section-heading-center" : ""}`}>
      <p className="section-eyebrow" data-reveal>
        {eyebrow}
      </p>
      <Tag className="section-title" id={id} data-reveal>
        {title}
      </Tag>
      {children && (
        <div className="section-subtitle" data-reveal>
          {children}
        </div>
      )}
    </div>
  );
}
