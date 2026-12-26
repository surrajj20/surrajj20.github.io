import { Nunito } from "next/font/google";
import avatar from "@/assets/avatar.webp";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import KonamiToast from "@/components/KonamiToast";
import Nav from "@/components/Nav";
import ScrollControls from "@/components/ScrollControls";
import SiteEffects from "@/components/SiteEffects";
import { socialLinks } from "@/data/links";
import { heroCard, profile, SITE_URL } from "@/data/profile";
import "@/styles/index.css";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${profile.name} | ${profile.role} | Portfolio`, template: `%s | ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name, url: SITE_URL }],
  // "./" is the address of the page being rendered.
  alternates: { canonical: "./" },
  // The share title and description come from each page's own.
  openGraph: { type: "website", siteName: profile.name, url: "./", images: ["/apple-icon.png"] },
  twitter: { card: "summary" },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};

export const viewport = {
  themeColor: "#ffffff",
};

// Tells search engines who the site is about.
const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: SITE_URL,
  image: `${SITE_URL}${avatar.src}`,
  address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "InsuranceDekho", url: "https://www.insurancedekho.com/" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University School of Information, Communication and Technology, GGSIPU",
    alternateName: ["USICT", "GGSIPU", "Guru Gobind Singh Indraprastha University"],
  },
  knowsAbout: heroCard.stack,
  sameAs: socialLinks.map((link) => link.href),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    {
      "@type": "WebSite",
      name: profile.name,
      alternateName: `${profile.name} Portfolio`,
      url: `${SITE_URL}/`,
      about: { "@id": person["@id"] },
    },
  ],
};

// Runs before first paint: applies the saved theme and enables the scroll-reveal styles.
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{if(localStorage.getItem("portfolio-theme")==="dark")d.dataset.theme="dark"}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={nunito.variable}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ScrollControls />
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
        <CommandPalette />
        <KonamiToast />
        <SiteEffects />
      </body>
    </html>
  );
}
