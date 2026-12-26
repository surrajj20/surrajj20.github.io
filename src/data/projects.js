import { FaComments, FaGithub, FaMasksTheater } from "react-icons/fa6";
import anugoonj from "@/assets/anugoonj.webp";
import appLaunching from "@/assets/app-launching.webp";
import bmiCalculator from "@/assets/bmi-calculator.webp";
import chatApp from "@/assets/chat-app.webp";
import codePlayer from "@/assets/code-player.webp";
import githubFinder from "@/assets/github-finder.webp";
import portfolio from "@/assets/portfolio.webp";
import weatherApp from "@/assets/weather-app.webp";
import weatherWebApp from "@/assets/weather-web-app.webp";

// `repo` is the repository name under github.com/surrajj20.
// `featured` projects also need an `icon`; they appear on the home page.
// `demo` is optional: leave it out when the hosted version is no longer online.
export const webTechnologies = [
  "Bootstrap",
  "JavaScript",
  "jQuery",
  "NodeJs",
  "ReactJs",
  "MongoDB",
  "Heroku",
];

export const webProjects = [
  {
    title: "Github Finder",
    description:
      "GitHub Finder is the portal for searching GitHub users with their name/ID. You can check their profiles along with their latest five repositories.",
    tags: ["ReactJs", "Github-API", "Bootstrap", "JavaScript", "Heroku"],
    repo: "Github-Finder",
    demo: "https://github-finder9988.netlify.app/",
    image: githubFinder,
    icon: FaGithub,
    featured: true,
  },
  {
    title: "Chat App",
    description:
      "Chat App is a Web App where you can join rooms with your friends and hang out with them, share media and location. All the messages are deleted as and when everyone leaves the room.",
    tags: ["NodeJs", "socket.io", "Bootstrap", "HTML", "CSS", "JavaScript", "Heroku"],
    repo: "node-v1-chat-app",
    image: chatApp,
    icon: FaComments,
    featured: true,
  },
  {
    title: "Anugoonj",
    description:
      "I worked as a frontend developer for developing the website for Anugoonj, the largest annual-cultural fest of GGSIPU, Delhi.",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "jQuery", "NodeJs", "Heroku"],
    repo: "Anugoonj2K20",
    image: anugoonj,
    icon: FaMasksTheater,
    featured: true,
  },
  {
    title: "CodePlayer",
    description:
      "CodePlayer is a portal to write and execute your HTML, CSS and JavaScript code in real-time. You don't need to install any editor/extensions. It directly runs on the browser.",
    tags: ["HTML", "CSS", "Bootstrap", "jQuery", "JavaScript", "GitHub"],
    repo: "codeplayer",
    demo: "https://surrajj20.github.io/codeplayer/",
    image: codePlayer,
  },
  {
    title: "Web-Portfolio",
    description:
      "Portfolio is to showcase academics, skills, projects and contact details and works in better manner.",
    tags: ["Bootstrap", "HTML", "CSS", "JavaScript", "jQuery"],
    repo: "Portfolio-of-SURAJ-SAH",
    demo: "https://surrajj20.github.io/Portfolio-of-SURAJ-SAH/",
    image: portfolio,
  },
  {
    title: "Simple Landing Page",
    description: "This is a simple Landing Page where you can showcase your Website/App.",
    tags: ["Bootstrap", "HTML", "CSS", "JavaScript"],
    repo: "App-Launching-Page",
    demo: "https://surrajj20.github.io/App-Launching-Page/",
    image: appLaunching,
  },
  {
    title: "Weather Web App",
    description:
      "Simple Web-App using this you can get weather conditions of your location. You can get your weather location by their name or the Zip code.",
    tags: ["NodeJs", "Weather-API", "HTML", "CSS", "JavaScript"],
    repo: "Weather-Web-App",
    image: weatherWebApp,
  },
];

export const androidTechnologies = ["React-Native", "Android Studio", "Flutter", "Dart"];

export const androidProjects = [
  {
    title: "Weather App",
    description:
      "App Shows Weather of different locations. You Search Weathers of different locations with name and zip code.",
    tags: ["Flutter", "Dart", "Weather API"],
    repo: "Weather-App",
    image: weatherApp,
  },
  {
    title: "BMI Calculator",
    description: "The app shows the content of website careerhigh.in in android devices.",
    tags: ["Flutter", "Dart", "Math Library"],
    repo: "BMI--Calculator-App",
    image: bmiCalculator,
  },
];
