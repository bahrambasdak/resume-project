import teamYabLogo from "./icon/teamYabLogo.png";
import webDevLogo from "./icon/web-dev.png";
import hoobernix from "./icon/logo-green.webp"

import classes from "./styles.module.scss";

const experiences = [
  {
    company: "TeamYab",
    logo: teamYabLogo,
    role: "Frontend Developer",
    period: "May 2022 – September 2026",
    description:
      "Developed and maintained a recruitment platform, building candidate and employer workflows, reusable components, dynamic forms, and role-based authentication. Integrated REST APIs and optimized application performance using Next.js rendering strategies, lazy loading, and code splitting, reducing initial load time by 40%.",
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
    period: "March  2025 – June 2025",
    description:
      "Developed frontend features for a telecom billing platform, building reusable data tables, responsive interfaces, and API integrations",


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
                <img src={experience.logo} alt="" loading="lazy" decoding="async" />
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
