import { FaGithub, FaInstagram, FaLinkedin, FaQuora } from "react-icons/fa6";
import { SiCodechef, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "blog", label: "Writing" },
  { id: "contact", label: "Contact" },
];

const github = { label: "GitHub", href: "https://github.com/surrajj20", icon: FaGithub };
const linkedin = {
  label: "LinkedIn",
  href: "https://www.linkedin.com/in/shahsuraj1200/",
  icon: FaLinkedin,
};
const instagram = {
  label: "Instagram",
  href: "https://www.instagram.com/suraj.shah1200/",
  icon: FaInstagram,
};
const quora = {
  label: "Quora",
  href: "https://www.quora.com/profile/Suraj-Shah-199",
  icon: FaQuora,
};

export const socialLinks = [linkedin, instagram, github];

export const codingProfiles = [
  { label: "CodeChef", href: "https://www.codechef.com/users/suraj_1200", icon: SiCodechef },
  {
    label: "GeeksforGeeks",
    href: "https://auth.geeksforgeeks.org/user/shahsuraj1200/profile",
    icon: SiGeeksforgeeks,
  },
  { label: "HackerRank", href: "https://www.hackerrank.com/shah_suraj1200", icon: SiHackerrank },
  github,
];

export const codingSocials = [linkedin, quora, instagram];
