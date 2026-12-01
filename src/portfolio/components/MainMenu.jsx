import { useEffect, useRef, useState } from "react";
import { MdClose, MdMenu } from "react-icons/md";
import classes from "../styles.module.scss";

const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#aboutMe", id: "aboutMe" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const MainMenu = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const progressFrame = useRef(null);

  useEffect(() => {
    const sectionIds = navigation.map(({ id }) => id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              Math.abs(first.boundingClientRect.top) -
              Math.abs(second.boundingClientRect.top)
          );
        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      if (progressFrame.current !== null) {
        return;
      }

      progressFrame.current = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
        progressFrame.current = null;
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (progressFrame.current !== null) {
        window.cancelAnimationFrame(progressFrame.current);
        progressFrame.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 760) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [menuOpen]);

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);
  };

  return (
    <header className={classes.main_menu}>
      <nav className={classes.main_menu_inner} aria-label="Main navigation">
        <a
          className={classes.brand}
          href="#home"
          onClick={() => handleNavigation("home")}
        >
          <span className={classes.brand_mark} aria-hidden="true">
            BB
          </span>
          <span>Bahram Basdak</span>
        </a>

        <button
          className={classes.menu_toggle}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? (
            <MdClose aria-hidden="true" />
          ) : (
            <MdMenu aria-hidden="true" />
          )}
        </button>

        <div
          className={`${classes.navigation} ${menuOpen ? classes.menu_open : ""}`}
          id="primary-navigation"
        >
          <ul className={classes.menu}>
            {navigation.map(({ label, href, id }) => (
              <li key={id}>
                <a
                  className={
                    activeSection === id ? classes.active_link : undefined
                  }
                  href={href}
                  aria-current={activeSection === id ? "location" : undefined}
                  onClick={() => handleNavigation(id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className={classes.contact_link} href="mailto:bahrambasdak@gmail.com">
            Let&apos;s talk
          </a>
        </div>
      </nav>
      <div
        className={classes.scroll_progress}
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(scrollProgress * 100)}
      >
        <span
          className={classes.scroll_progress_fill}
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
};

export default MainMenu;
