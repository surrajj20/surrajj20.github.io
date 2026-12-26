import Link from "next/link";
import SectionHeading from "./SectionHeading";

export default function PageHeader(props) {
  return (
    <>
      <Link className="back-link" href="/">
        <span aria-hidden="true">←</span> Home
      </Link>
      <SectionHeading as="h1" {...props} />
    </>
  );
}
