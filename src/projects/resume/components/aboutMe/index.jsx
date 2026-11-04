import classes from "./styles.module.scss";

const highlights = [
  { value: "4+", label: "years building for the web" },
  { value: "React", label: "and Next.js applications" },
  { value: "End to end", label: "from design through delivery" },
];

const AboutMe = () => (
  <section className={`${classes.about_me} page`} id="aboutMe" aria-labelledby="about-title">
    <div className={classes.about_content}>
      <div className={classes.about_intro}>
        <p className="section_eyebrow">A little about me</p>
        <h2 className="section_title" id="about-title">
          I care about how it works—and how it feels.
        </h2>
      </div>
      <div className={classes.about_details}>
        <p>
          I&apos;m a frontend engineer with 4+ years of experience building
          production web apps with React, Next.js, TypeScript, and Tailwind CSS.
          I turn product requirements into responsive, reusable interfaces, and
          partner with Product, Design, and Backend teams to ship reliable
          experiences.
        </p>
        <p>
          My work spans the full frontend lifecycle: shaping architecture,
          integrating APIs and authentication, managing application state, and
          improving quality through testing and performance work.
        </p>
      </div>
      <ul className={classes.highlights} aria-label="Experience highlights">
        {highlights.map(({ value, label }) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default AboutMe;
