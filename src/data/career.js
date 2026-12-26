import {
  FaCarSide,
  FaDatabase,
  FaGraduationCap,
  FaSchool,
  FaShieldHalved,
} from "react-icons/fa6";

// `highlights` are the result tiles; `match` finds the bullet each number comes from.
export const experience = [
  {
    title: "InsuranceDekho (CarDekho Group Pvt Ltd)",
    href: "https://www.insurancedekho.com/",
    subtitle: "Software Engineer II",
    duration: "Mar 2024 – Present",
    location: "Gurugram, Haryana",
    icon: FaShieldHalved,
    highlights: [
      { value: "50–60%", label: "More business revenue", match: /SSP bundling/ },
      { value: "52% → 68%", label: "KYC conversion", match: /OneClick KYC/ },
      { value: "62% → 78%", label: "Plan visibility", match: /plan visibility/ },
    ],
    details: [
      "Integrated SSP bundling plan with motor insurance products, driving a 50–60% increase in business revenue through optimized cross-sell conversion.",
      "Upgraded MongoDB v3 to v7, fixing security vulnerabilities and improving query latency for the leads pipeline.",
      "Integrated RabbitMQ (RMQ) to optimize API performance and implemented a resilient structure to handle failures and downtime in the escrow-based proposal journey.",
      "Integrated OneClick KYC via SurePass service, increasing KYC conversion rates from 52% to 68% and minimizing customer drop-offs.",
      "Automated cancellation and refund processes using Node Scheduler Cron Jobs in the escrow-based proposal journey.",
      "Reduced quote processing time in motor products, increasing plan visibility from 62% to 78% and helping customers make decisions faster.",
      "Streamlined and optimized key REST APIs for motor products, significantly reducing response times across the journey flow.",
    ],
  },
  {
    title: "InsuranceDekho (CarDekho Group Pvt Ltd)",
    href: "https://www.insurancedekho.com/",
    subtitle: "Software Engineer I",
    duration: "Aug 2022 – Mar 2024",
    location: "Gurugram, Haryana",
    icon: FaShieldHalved,
    highlights: [
      { value: "3% → 7%", label: "Proposal conversion", match: /one-pager proposal/ },
      { value: "40%", label: "Less deployment time", match: /deployment time/ },
    ],
    details: [
      "Designed and launched a one-pager proposal journey in motor products, boosting conversion rates from 3% to 7%.",
      "Integrated MongoDB and Redis cache to store and fetch data internally, significantly reducing third-party API costs.",
      "Integrated Jest unit test suite with automation in an Agile/Scrum workflow, running test cases on every sprint cycle to ensure bug-free production deployments.",
      "Migrated critical microservices to Docker and implemented CI/CD pipelines, enhancing scalability and reducing deployment time by 40%.",
    ],
  },
  {
    title: "CarDekho (CarDekho Group Pvt Ltd)",
    href: "https://www.cardekho.com/",
    subtitle: "Software Engineer Intern",
    duration: "Jan 2022 – Aug 2022",
    location: "Gurugram, Haryana",
    icon: FaCarSide,
    details: [
      "Integrated real-time maps and automated location monitoring into the OTO-SFA app, enabling precise tracking of user visits and check-in events.",
      "Built key app features, including reusable React components with hooks, a Redux-powered custom dashboard, and an offline-online attendance punching system for field sales teams.",
    ],
  },
  {
    title: "Gordian Technologies Pvt Ltd",
    href: "https://www.gordian.in/",
    subtitle: "MERN Stack Development Engineering Intern",
    duration: "Dec 2020 – Dec 2021",
    icon: FaDatabase,
    details: [
      "Developed Entire Signup/Login API from scratch.",
      "Designed frontend with React-Native on App from scratch and Backend with NodeJs.",
      "Worked on System Design and API Integration for deployment and production of the application.",
    ],
  },
];

export const education = [
  {
    title: "Bachelors in Computer Science and Engineering",
    subtitle: "University School Of Information Communication and Technology, GGSIPU",
    duration: "Aug 2018 – June 2022",
    icon: FaGraduationCap,
    details: [
      "Courses undertaken: Object Oriented Programming, Data Structures and Algorithms, Operating Systems, Database Management Systems, Networks, Computer Architecture.",
      "CGPA: 8.195/10",
    ],
  },
  {
    title: "Intermediate",
    subtitle: "National Examination Board, Nepal",
    icon: FaSchool,
    details: [
      "Courses undertaken: Physics, Chemistry and Mathematics.",
      "Scored 73.60% in 12th National Examination Board.",
    ],
  },
];
