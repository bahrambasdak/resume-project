import classes from "./styles.module.scss";

const MySkills = ({ skills }) => (
  <section className={`${classes.my_skills} page`} id="skills" aria-labelledby="skills-title">
    <div className={classes.my_skills_section}>
      <div className={classes.section_heading}>
        <p className="section_eyebrow">Tools of the trade</p>
        <h2 className="section_title" id="skills-title">
          The stack I work with.
        </h2>
        <p className="section_intro">
          Practical tools for building maintainable, accessible, and responsive
          user experiences.
        </p>
      </div>
      <ul className={classes.skills}>
        {skills.map((skill) => (
          <li className={classes.skill} key={skill.name}>
            <span className={classes.logo} style={{ color: skill.color }} aria-hidden="true">
              {skill.logo}
            </span>
            <span className={classes.name}>{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default MySkills;
