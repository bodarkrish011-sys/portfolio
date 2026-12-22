import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const socialData = [
  {
    id: 1,
    name: "GitHub",
    description: "Check out my projects and open-source contributions.",
    icon: FaGithub,
    link: "https://github.com/bodarkrish011-sys",
  },
  {
    id: 2,
    name: "LinkedIn",
    description: "Connect with me professionally",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/krish-bodar-200374364/",
  },
  {
    id: 3,
    name: "Email",
    description:
      "I build products that people actually use. If you have an idea, let's talk.",
    icon: MdEmail,
    link: "mailto:bodarkrish011@gmail.com",
  },
];

export default socialData;
