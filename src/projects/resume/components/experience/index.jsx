import teamYabLogo from "./icon/teamYabLogo.svg";
import webDevLogo from "./icon/web-dev.png";
import hoobernix from "./icon/logo-green.webp"

import classes from "./styles.module.scss";

const experiences = [
  {
    company: "TeamYab",
    logo: teamYabLogo,
    role: "Frontend Developer",
    period: "October 2022 – Present",
    description:
      "Collaborating with the frontend team to build and maintain the company’s web products.",
  },
  {
    company: "Freelance",
    logo: webDevLogo,
    role: "Web Developer",
    period: "November 2021 – October 2022",
    description:
      "Delivered web development projects while building experience across the frontend stack.",
  },
    {
    company: "Hoobernix",
    logo: hoobernix,
    role: "Frontend Developer",
    period: "May 2025 – June 2025",
    description:
      "At Hoobernix, I developed high-performance Next.js features using advanced rendering and image optimization strategies, reducing average page load time by 500 ms for a critical billing platform. I also built reusable, scalable data tables with pagination and filtering to minimize manual work, while working independently and collaborating closely with backend developers to deliver reliable features.",


  },
];

export const Experience = () => (
  <section className={`${classes.experience_page} page`} id="experience" aria-labelledby="experience-title">
    <div className={classes.page_container}>
      <div className={classes.section_heading}>
        <p className="section_eyebrow">Where I&apos;ve worked</p>
        <h2 className="section_title" id="experience-title">
          Experience
        </h2>
      </div>
      <div className={classes.experience_container}>
        {experiences.map((experience) => (
          <article className={classes.experience} key={experience.company}>
            <div className={classes.experience_header}>
              <div className={classes.logo}>
                <img src={experience.logo} alt="" />
              </div>
              <p className={classes.period}>{experience.period}</p>
            </div>
            <h3 className={classes.company}>{experience.company}</h3>
            <p className={classes.role}>{experience.role}</p>
            <p className={classes.description}>{experience.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
