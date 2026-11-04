import { AiFillLinkedin } from "react-icons/ai";
import { BsGithub } from "react-icons/bs";
import classes from "./styles.module.scss";

const Footer = () => (
  <footer className={`${classes.page_container} page`} id="contact">
    <div className={classes.container}>
      <div className={classes.contact_copy}>
        <p className={classes.eyebrow}>Have a project in mind?</p>
        <h2 className={classes.title}>Let&apos;s make something useful.</h2>
        <p className={classes.desc}>
          I&apos;m always glad to hear about thoughtful products and good
          collaborations.
        </p>
        <a className={classes.email} href="mailto:bahrambasdak@gmail.com">
          bahrambasdak@gmail.com
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className={classes.footer_bottom}>
        <p>© {new Date().getFullYear()} Bahram Basdak</p>
        <div className={classes.link} aria-label="Social profiles">
          <a
            href="https://github.com/bahrambasdak"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <BsGithub aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/bahrambasdak/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <AiFillLinkedin aria-hidden="true" />
          </a>
        </div>
        <a href="#home" className={classes.back_to_top}>
          Back to top ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
