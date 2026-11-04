import { AiFillFilePdf, AiFillLinkedin } from "react-icons/ai";
import { BsGithub } from "react-icons/bs";
import resume from "../../Bahram-Basdak-CV.pdf";
import homePage from "../../img/homePage.jpg";
import classes from "./styles.module.scss";

const HomePage = () => (
  <section className={`${classes.Home_header} page`} id="home" aria-labelledby="hero-title">
    <div className={classes.hero_copy}>
      <p className="section_eyebrow">Frontend engineer · Tehran, Iran</p>
      <h1 id="hero-title">
        I build
        <br />
        digital products
        <br />
        with <span>care.</span>
      </h1>
      <p className={classes.aboutMe}>
        I turn product ideas and Figma designs into polished, responsive web
        experiences. I work across the frontend lifecycle—from architecture and
        API integration to testing and production maintenance.
      </p>

      <div className={classes.hero_actions}>
        <a className={classes.primary_action} href="#projects">
          Explore my work <span aria-hidden="true">↗</span>
        </a>
        <a className={classes.secondary_action} href={resume} download>
          <AiFillFilePdf aria-hidden="true" />
          Download résumé
        </a>
      </div>

      <div className={classes.hero_footer}>
        <span className={classes.availability}>
          <span aria-hidden="true" />
          Open to thoughtful collaborations
        </span>
        <div className={classes.main_header_link} aria-label="Social profiles">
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
      </div>
    </div>

    <div className={classes.hero_visual}>
      <div className={classes.photo_frame}>
        <img
          src={homePage}
          alt="Portrait of Bahram Basdak"
          className={classes.myPicture}
        />
      </div>
      <div className={classes.visual_note}>
        <span>01</span>
        <span>Design-minded frontend development</span>
      </div>
      <span className={classes.visual_decoration} aria-hidden="true">
        BB
      </span>
    </div>
  </section>
);

export default HomePage;
