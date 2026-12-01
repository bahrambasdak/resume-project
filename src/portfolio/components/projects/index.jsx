import { useState } from "react";
import { HiArrowSmRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import classes from "./styles.module.scss";

const filters = [
  { label: "All work", value: "all" },
  { label: "Products", value: "product" },
  { label: "Experiments", value: "experiment" },
  { label: "Demos", value: "demo" },
];

const categoryLabels = {
  product: "Product",
  experiment: "Experiment",
  demo: "Interactive demo",
};

const ProjectLink = ({ project }) => {
  const linkContent = (
    <>
      View project <HiArrowSmRight aria-hidden="true" />
    </>
  );

  if (project.space === "internal") {
    return (
      <Link className={classes.project_link} to={project.path}>
        {linkContent}
      </Link>
    );
  }

  return (
    <a
      className={classes.project_link}
      href={project.path}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.title} project (opens in a new tab)`}
    >
      {linkContent}
    </a>
  );
};

const Projects = ({ projects }) => {
  const [activeFilter, setActiveFilter] = useState("all");
  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      className={`${classes.portfolio_page} page`}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className={classes.portfolio}>
        <div className={classes.section_heading}>
          <p className="section_eyebrow">Selected work</p>
          <h2 className="section_title" id="projects-title">
            A few things I've helped build.
          </h2>
          <p className="section_intro">
            Explore shipped products, interactive experiments, and demos.
          </p>
        </div>

        <div className={classes.project_toolbar}>
          <div
            className={classes.project_filters}
            role="group"
            aria-label="Filter projects"
          >
            {filters.map(({ label, value }) => (
              <button
                className={
                  activeFilter === value ? classes.active_filter : undefined
                }
                key={value}
                type="button"
                aria-pressed={activeFilter === value}
                onClick={() => setActiveFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className={classes.project_count} aria-live="polite">
            {visibleProjects.length}{" "}
            {visibleProjects.length === 1 ? "project" : "projects"}
          </p>
        </div>

        <div className={classes.projects}>
          {visibleProjects.map((project, index) => (
            <article className={classes.project} key={project.title}>
              <div className={classes.img_section}>
                <img
                  src={project.img}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  decoding="async"
                  width={project.imageWidth}
                  height={project.imageHeight}
                />
                <span className={classes.project_number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className={classes.desc_section}>
                <span className={classes.project_category}>
                  {categoryLabels[project.category]}
                </span>
                <h3 className={classes.project_title}>{project.title}</h3>
                <p className={classes.desc}>{project.desc}</p>
                <ProjectLink project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
