import ExternalLink from "@/components/ExternalLink";
import PageHeader from "@/components/PageHeader";
import { codingProfiles, codingSocials } from "@/data/links";

export const metadata = {
  title: "Competitive Programming",
  description: "Competitive programming profiles of Suraj Sah on CodeChef, GeeksforGeeks, HackerRank and GitHub.",
};

const groups = [
  { title: "Profile Links", links: codingProfiles },
  { title: "Social Links", links: codingSocials },
];

export default function CompetitiveProgrammingPage() {
  return (
    <section className="section page-section">
      <div className="container">
        <PageHeader eyebrow="Programming Language" title="Competitive Programmer" />
        {groups.map((group) => (
          <div className="link-group" key={group.title}>
            <h2 data-reveal>{group.title}</h2>
            <ul className="service-grid">
              {group.links.map(({ label, href, icon: Icon }, index) => (
                <li key={label} data-reveal style={{ "--reveal-index": index }}>
                  <ExternalLink className="service-card card card-interactive" href={href}>
                    <span className="icon-tile">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="service-title">{label}</span>
                    <span className="service-arrow" aria-hidden="true">→</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
