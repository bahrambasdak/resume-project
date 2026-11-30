import { useEffect } from "react";
import { AiFillApi, AiFillHtml5 } from "react-icons/ai";
import { FaGitAlt } from "react-icons/fa";
import { GrReactjs } from "react-icons/gr";
import { IoLogoCss3, IoLogoJavascript, IoLogoSass } from "react-icons/io";
import {
  SiCypress,
  SiJest,
  SiNodedotjs,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import AboutMe from "./components/aboutMe";
import MainMenu from "./components/MainMenu";
import { Certificates } from "./components/certificates";
import { Experience } from "./components/experience";
import Footer from "./components/footer";
import HomePage from "./components/home-page";
import MySkills from "./components/mySkills/MySkills";
import Projects from "./components/projects";
import work2 from "./img/work2.JPG";
import work4 from "./img/work4.JPG";
import work5 from "./img/work5.JPG";
import work6 from "./img/work6.JPG";
import work7 from "./img/work7.JPG";
import "./mainStyles.scss";

const skills = [
  { name: "JavaScript", logo: <IoLogoJavascript />, color: "#b69a18" },
  { name: "React", logo: <GrReactjs />, color: "#198b9c" },
  { name: "Next.js", logo: <TbBrandNextjs />, color: "#242722" },
  { name: "HTML5", logo: <AiFillHtml5 />, color: "#d86734" },
  { name: "CSS3", logo: <IoLogoCss3 />, color: "#3172b7" },
  { name: "Git", logo: <FaGitAlt />, color: "#d45d35" },
  { name: "Sass", logo: <IoLogoSass />, color: "#b55183" },
  { name: "REST APIs", logo: <AiFillApi />, color: "#54815a" },
  { name: "Redux", logo: <SiRedux />, color: "#7852aa" },
  { name: "Tailwind CSS", logo: <SiTailwindcss />, color: "#38bdf8" },
  { name: "TanStack Query", logo: "TQ", color: "#ef4444" },
  { name: "Zod", logo: "Z", color: "#3068b7" },
  { name: "Zustand", logo: "Z", color: "#3d3d3d" },
  { name: "TypeScript", logo: <SiTypescript />, color: "#3178c6" },
  { name: "shadcn/ui", logo: "UI", color: "#18181b" },
  { name: "Node.js", logo: <SiNodedotjs />, color: "#539e43" },
  { name: "Cypress", logo: <SiCypress />, color: "#5c5c5c" },
  { name: "Jest", logo: <SiJest />, color: "#99425b" },
];

const projects = [
  {
    title: "Mahkamyar",
    img: work7,
    category: "product",
    space: "external",
    path: "https://mahkamyar.com/",
    desc: "An intelligent electronic system designed to make judicial services available offline.",
  },
  {
    title: "TeamYab",
    img: work6,
    category: "product",
    space: "external",
    path: "https://www.teamyab.com/",
    desc: "A product I work on in collaboration with the TeamYab team.",
  },
  {
    title: "Huralya",
    img: work5,
    category: "experiment",
    space: "external",
    path: "https://huralya-web3.netlify.app/",
    desc: "A Web3 frontend with wallet connections for Trust Wallet and MetaMask.",
  },
  {
    title: "Product Manager",
    img: work2,
    category: "demo",
    space: "internal",
    path: "/product-manager",
    desc: "A store management panel for viewing, adding, editing, and removing products.",
  },
  {
    title: "Face Landmark",
    img: work4,
    category: "experiment",
    space: "external",
    path: "https://face-landmark.netlify.app/",
    desc: "An interactive demo that detects facial landmarks and draws points on a face.",
  },
];

const Main = () => {
  useEffect(() => {
    const sections = document.querySelectorAll("#main-content > .page");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("scroll-revealed"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.12,
      }
    );

    sections.forEach((section) => {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="App">
      <a className="skip_link" href="#main-content">
        Skip to content
      </a>
      <MainMenu />
      <main className="Container" id="main-content">
        <HomePage />
        <AboutMe />
        <Experience />
        <Projects projects={projects} />
        <MySkills skills={skills} />
        <Certificates />
        <Footer />
      </main>
    </div>
  );
};

export default Main;
