import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section page-section">
      <div className="container">
        <SectionHeading as="h1" eyebrow="404" title="Page not found" center />
        <div className="section-cta">
          <Link className="btn btn-dark ripple" href="/">
            Back to home <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
