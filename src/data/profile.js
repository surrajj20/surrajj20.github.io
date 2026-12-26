import { FaCode, FaDatabase, FaEarthAsia, FaPen } from "react-icons/fa6";

export const SITE_URL = "https://surrajj20.github.io";
export const GITHUB_USERNAME = "surrajj20";
export const RESUME_URL = "/SurajSahResume.pdf";
export const COFFEE_URL = "https://www.buymeacoffee.com/surajsah";

export const profile = {
  name: "Suraj Sah",
  role: "Senior Software Engineer",
  tagline: "CSE · USICT · GGSIPU · Gurugram",
  email: "shah.suraj1200@gmail.com",
  location: "Gurugram, Haryana, India",
  description:
    "Portfolio of Suraj Sah, Senior Software Engineer in Gurugram and GGSIPU (USICT) Computer Science graduate. Node.js, React.js, TypeScript and MongoDB projects.",
  greeting: "Hi, Welcome to my portfolio.",
};

const headline =
  "Senior Software Engineer with 4+ years of experience building scalable microservices and full-stack web applications using Node.js, React.js, TypeScript, and MongoDB.";

export const heroIntro = `${profile.greeting} ${headline}`;

export const bio = [
  `${headline} Proven track record of improving conversion rates, optimizing API performance, and delivering production-ready systems in fintech and automotive domains. Experienced with Docker, RabbitMQ, and Redis.`,
  "I designed a reusable architecture that 3+ product teams have adopted, and mentored 2 interns who grew into full SDE roles.",
  "I work across the full stack: React.js, JavaScript and HTML/CSS on the front end, Node.js, Express.js and MongoDB on the back end. I have also built sites in WordPress.",
  "I studied Computer Science and Engineering at USICT, GGSIPU, and I'm based in Gurugram, Haryana, India.",
];

export const stats = [
  { value: 10, label: "Projects and Apps" },
  { value: 6, label: "Courses" },
  { value: 2, label: "Published Articles" },
];

export const services = [
  { title: "Web D Projects", href: "/projects", icon: FaCode },
  { title: "Programming Language", href: "/competitive-programming", icon: FaDatabase },
  { title: "Android Applications", href: "/android", icon: FaEarthAsia },
  { title: "Content Writing", href: "https://www.quora.com/profile/Suraj-Shah-199", icon: FaPen },
];

// The card beside the intro. "Currently" and "Previously" come from data/career.js.
export const heroCard = {
  monogram: "SS",
  status: "4+ years of experience",
  education: "B.Tech in Computer Science, USICT, GGSIPU",
  stack: ["Node.js", "React.js", "TypeScript", "MongoDB"],
};
