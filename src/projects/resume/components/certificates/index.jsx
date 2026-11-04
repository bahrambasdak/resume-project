import jsCertificate from "./img/jsCertificate.JPG";
import queraReact from "./img/queraReact.JPG";
import webCertificate from "./img/webCertificate.JPG";
import classes from "./styles.module.scss";

const certificates = [
  {
    image: jsCertificate,
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "February 2022",
    link: "https://freecodecamp.org/certification/fcca1e9d62f-440a-4640-80f7-63aef7eca4ac/javascript-algorithms-and-data-structures",
  },
  {
    image: webCertificate,
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "December 2021",
    link: "https://freecodecamp.org/certification/fcca1e9d62f-440a-4640-80f7-63aef7eca4ac/responsive-web-design",
  },
  {
    image: queraReact,
    title: "Jump Frontend with React",
    issuer: "Quera",
    date: "July 2022",
    link: "https://quera.org/certificate/bbJtF0PT/",
  },
];

export const Certificates = () => (
  <section className={`${classes.page_container} page`} aria-labelledby="certificates-title">
    <div className={classes.container}>
      <div className={classes.section_heading}>
        <p className="section_eyebrow">Learning along the way</p>
        <h2 className="section_title" id="certificates-title">
          Certificates
        </h2>
      </div>
      <div className={classes.certificates}>
        {certificates.map((certificate) => (
          <a
            className={classes.certificate}
            key={certificate.title}
            href={certificate.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`${certificate.title}, ${certificate.issuer} (opens in a new tab)`}
          >
            <div className={classes.text}>
              <span className={classes.issuer}>{certificate.issuer}</span>
              <h3 className={classes.title}>{certificate.title}</h3>
              <span className={classes.period}>{certificate.date}</span>
            </div>
            <div className={classes.logo}>
              <img src={certificate.image} alt="" loading="lazy" />
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);
