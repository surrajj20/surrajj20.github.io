import { experience } from "@/data/career";
import { heroCard } from "@/data/profile";

const companyOf = ({ title }) => title.split(" ")[0];

export default function HeroCard() {
  const [latest] = experience;
  const isCurrent = /present/i.test(latest.duration);
  const previous = [...new Set(experience.map(companyOf))].filter((name) => name !== companyOf(latest));

  const rows = [
    [isCurrent ? "Currently" : "Latest", `${latest.subtitle} · ${companyOf(latest)}`],
    ["Previously", previous.join(" · ")],
    ["Education", heroCard.education],
    ["Core stack", heroCard.stack.join(" · ")],
  ];

  return (
    <div className="hero-card">
      <div className="hero-card-top">
        <span className="hero-card-status">
          <span className="hero-card-dot" aria-hidden="true" />
          {heroCard.status}
        </span>
        <span className="hero-card-monogram" aria-hidden="true">
          {heroCard.monogram}
        </span>
      </div>
      <dl className="hero-card-rows">
        {rows.map(([label, value]) => (
          <div className="hero-card-row" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
