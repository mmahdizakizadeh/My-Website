import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSite } from "../context/SiteContext";

function RichText({ value }: { value: string }) {
  return <span dangerouslySetInnerHTML={{ __html: value }} />;
}

export function Header() {
  const { t, language, toggleLanguage, theme, toggleTheme } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        navRef.current &&
        buttonRef.current &&
        !navRef.current.contains(target) &&
        !buttonRef.current.contains(target)
      )
        setMenuOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 850) setMenuOpen(false);
    };
    document.addEventListener("click", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header className="header" id="home">
      <nav className="navbar" aria-label={t("nav.primary")}>
        <a href="#top" className="logo" title="M Mahdi Zk">
          M Mahdi Zk <span aria-hidden="true">.</span>
        </a>
        <ul
          className={`nav-menu${menuOpen ? " active" : ""}`}
          id="navMenu"
          ref={navRef}
        >
          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              {t("nav.about")}
            </a>
          </li>
          <li>
            <a href="#experience" onClick={() => setMenuOpen(false)}>
              {t("nav.experience")}
            </a>
          </li>
          <li>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              {t("nav.work")}
            </a>
          </li>
          <li>
            <a href="#articles" onClick={() => setMenuOpen(false)}>
              {t("nav.articles")}
            </a>
          </li>
          <li>
            <a
              href="#contact"
              title={t("nav.contact")}
              onClick={() => setMenuOpen(false)}
            >
              {t("nav.contact")}
            </a>
          </li>
        </ul>
        <button
          ref={buttonRef}
          className="menu-toggle"
          id="menuToggle"
          type="button"
          aria-label={menuOpen ? t("ui.menuClose") : t("ui.menuOpen")}
          aria-expanded={menuOpen}
          aria-controls="navMenu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
        <div className="nav-controls">
          <button
            className="theme-toggle language-toggle"
            id="languageToggle"
            type="button"
            aria-label={t("ui.languageSwitch")}
            title={t("ui.languageTitle")}
            onClick={toggleLanguage}
          >
            {language.toUpperCase()}
          </button>
          <button
            className="theme-toggle"
            id="themeToggle"
            type="button"
            aria-label={
              theme === "light" ? t("ui.themeDark") : t("ui.themeLight")
            }
            aria-pressed={theme === "dark"}
            title={theme === "light" ? "Dark Mode" : "Light Mode"}
            onClick={toggleTheme}
          >
            <span aria-hidden="true">◐</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export function NamePlate() {
  return (
    <h1 className="my-name" id="my-name">
      <span className="first-name">
        <em title="Mohammad">Mohammad</em>
        <em title="Mahdi">Mahdi</em>
      </span>
      <span className="last-name">
        <em title="Zakizadeh">Zakizadeh</em>
      </span>
    </h1>
  );
}

export function Hero() {
  const { t } = useSite();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow">{t("hero.eyebrow")}</p>
        <h2 id="hero-title">
          <RichText value={t("hero.title")} />
        </h2>
        <p className="hero-description">
          <RichText value={t("hero.description1")} />
        </p>
        <p className="hero-description">
          <RichText value={t("hero.description2")} />
        </p>
        <p className="hero-description">
          <RichText value={t("hero.description3")} />
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="button button-dark">
            {t("hero.button.work")} <span aria-hidden="true">↗</span>
          </a>
          <a
            href="#contact"
            className="simple-link"
            title={t("hero.button.contact")}
          >
            {t("hero.button.contact")} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="orbit orbit-three"></div>
        <div className="hero-circle">
          <span>M</span>
        </div>
        <div className="coordinates">
          35° 41' 02" N<br />
          51° 23' 44" E
        </div>
        <div className="hero-label">{t("hero.artLabel")}</div>
      </div>
    </section>
  );
}

export function Philosophy() {
  const { t } = useSite();
  return (
    <section className="statement" aria-labelledby="statement-title">
      <div className="container">
        <p className="section-label">{t("statement.label")}</p>
        <h2 id="statement-title">
          <RichText value={t("statement.title")} />
        </h2>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useSite();
  return (
    <section
      className="section container"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-heading">
        <p className="section-label">{t("about.label")}</p>
        <h2 id="about-title">
          <RichText value={t("about.title")} />
        </h2>
      </div>
      <div className="about-grid">
        <div className="about-intro">
          <p>
            <RichText value={t("about.intro1")} />
          </p>
          <p>{t("about.intro2")}</p>
        </div>
        <div className="about-content">
          <p>{t("about.description1")}</p>
          <p>{t("about.description2")}</p>
        </div>
      </div>
      <ul className="about-details reveal">
        {[1, 2, 3, 4].map((n) => (
          <li className="about-detail" key={n}>
            <span className="about-detail-number">
              {String(n).padStart(2, "0")}
            </span>
            <div>
              <h3>{t(`about.skill${n}`)}</h3>
              <p>{t(`about.skill${n}.description`)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="about-journey">
        <span className="about-journey-label">{t("about.journey.label")}</span>
        <p>{t("about.journey.description")}</p>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = useSite();
  return (
    <section
      className="dark-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section container">
        <div className="section-heading light">
          <p className="section-label">{t("experience.label")}</p>
          <h2 id="experience-title">
            <RichText value={t("experience.title")} />
          </h2>
        </div>
        <ol className="timeline">
          <li className="timeline-item">
            <time className="timeline-date" dateTime="2026">
              2026 — Present
            </time>
            <div>
              <h3>{t("experience.item1.title")}</h3>
              <p>{t("experience.item1.description")}</p>
            </div>
          </li>
          <li className="timeline-item">
            <time className="timeline-date" dateTime="2025">
              2025 — 2026
            </time>
            <div>
              <h3>{t("experience.item2.title")}</h3>
              <p>{t("experience.item2.description")}</p>
            </div>
          </li>
          <li className="timeline-item">
            <span className="timeline-date">{t("experience.item3.date")}</span>
            <div>
              <h3>{t("experience.item3.title")}</h3>
              <p>
                <RichText value={t("experience.item3.description")} />
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Projects({
  onProjectClick,
  enhanced = false,
}: {
  onProjectClick?: (slug: string) => void;
  enhanced?: boolean;
}) {
  const { t } = useSite();
  const items = [
    {
      id: 1,
      title: t("projects.item1.title"),
      category: t("projects.item1.category"),
      slug: "interactive-web",
      art: "project-one",
    },
    {
      id: 2,
      title: t("projects.item2.title"),
      category: t("projects.item2.category"),
      slug: "personal-interface",
      art: "project-two",
    },
    {
      id: 3,
      title: t("projects.item3.title"),
      category: t("projects.item3.category"),
      slug: "creative-system",
      art: "project-three",
    },
  ];
  return (
    <section
      className="section container"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <p className="section-label">{t("projects.label")}</p>
        <h2 id="projects-title">
          <RichText value={t("projects.title")} />
        </h2>
      </div>
      <div className="projects-grid">
        {items.map((item) => (
          <article
            className={`project${item.id === 1 ? " project-large" : ""}`}
            key={item.id}
          >
            <a
              href={enhanced ? `?project=${item.slug}` : "#"}
              aria-label={t(`projects.item${item.id}.aria`)}
              onClick={
                enhanced
                  ? (e: { preventDefault: () => void }) => {
                      e.preventDefault();
                      onProjectClick?.(item.slug);
                    }
                  : undefined
              }
            >
              <div className={`project-image ${item.art}`} aria-hidden="true">
                <span>{String(item.id).padStart(2, "0")}</span>
                <div
                  className={
                    item.id === 1
                      ? "abstract-shape"
                      : item.id === 2
                        ? "abstract-circle"
                        : "grid-shape"
                  }
                ></div>
              </div>
              <div className="project-info">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                </div>
                <span className="project-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Articles({
  onArticleClick,
  enhanced = false,
}: {
  onArticleClick?: (slug: string) => void;
  enhanced?: boolean;
}) {
  const { t } = useSite();
  const items = [
    {
      id: 1,
      slug: "simple-interfaces",
      category: t("articles.category1"),
      date: "05 Sep 2026",
      iso: "2026-09-05",
      title: t("articles.item1.title"),
    },
    {
      id: 2,
      slug: "small-web-projects",
      category: t("articles.category2"),
      date: "28 Aug 2026",
      iso: "2026-08-28",
      title: t("articles.item2.title"),
    },
    {
      id: 3,
      slug: "systems-thinking",
      category: t("articles.category3"),
      date: "12 Aug 2026",
      iso: "2026-08-12",
      title: t("articles.item3.title"),
    },
  ];
  return (
    <section
      className="articles-section"
      id="articles"
      aria-labelledby="articles-title"
    >
      <div className="section container">
        <div className="section-heading">
          <p className="section-label">{t("articles.label")}</p>
          <h2 id="articles-title">
            <RichText value={t("articles.title")} />
          </h2>
        </div>
        <ul className="articles-list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={enhanced ? `?article=${item.slug}` : "#"}
                className="article"
                onClick={
                  enhanced
                    ? (e: { preventDefault: () => void }) => {
                        e.preventDefault();
                        onArticleClick?.(item.slug);
                      }
                    : undefined
                }
              >
                <span className="article-number" aria-hidden="true">
                  {String(item.id).padStart(2, "0")}
                </span>
                <div>
                  <small>
                    <span>{item.category}</span> ·{" "}
                    <time dateTime={item.iso}>{item.date}</time>
                  </small>
                  <h3>{item.title}</h3>
                </div>
                <span className="article-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useSite();
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-content">
        <p className="section-label">{t("contact.label")}</p>
        <h2 id="contact-title">
          <RichText value={t("contact.title")} />
        </h2>
        <a
          href="mailto:m.mahdi.zakizadeh.1380@gmail.com"
          className="email"
          title={t("contact.emailTitle")}
        >
          <span className="email-number" aria-hidden="true">
            01
          </span>
          <span className="email-text">m.mahdi.zakizadeh.1380@gmail.com</span>
          <span className="email-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
        <nav className="social-links" aria-label={t("contact.social")}>
          <ul>
            <li>
              <a
                href="https://github.com/mmahdizakizadeh"
                rel="noopener noreferrer"
                title="GitHub"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://x.com/Mmahdi__Zk"
                aria-label={t("contact.linkedin")}
              >
                Twitter
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/mmahdi__zk"
                rel="noopener noreferrer"
                title="Instagram"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://t.me/Mmahdi_Zkk"
                rel="noopener noreferrer"
                title="Telegram"
              >
                Telegram
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useSite();
  return (
    <footer className="footer container">
      <p>© 2026 Mohammad Mahdi Zakizadeh</p>
      <p>{t("footer.description")}</p>
      <a href="#top" className="footer-back">
        <span title={t("footer.back")}>{t("footer.back")}</span>
        <span className="footer-back-arrow" aria-hidden="true">
          ↑
        </span>
      </a>
    </footer>
  );
}

export function RevealEffects() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(
      ".section-heading, .about-grid, .about-details, .timeline-item, .project, .article, .contact-content, .skill-card",
    );
    nodes.forEach((node) => node.classList.add("reveal"));
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((node) => node.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}

export function MainLayout({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const current = window.scrollY;
      setHidden(current > last && current > 150);
      last = current;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".header");
    if (header)
      header.style.transform = hidden ? "translateY(-100%)" : "translateY(0)";
  }, [hidden]);
  return (
    <>
      <Header />
      {children}
    </>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <MainLayout>
        <main>{children}</main>
      </MainLayout>
      <Footer />
      <RevealEffects />
    </>
  );
}

export function RichHeading({ children }: { children: string }) {
  return <RichText value={children} />;
}

export function SectionHeading({
  label,
  title,
  id,
}: {
  label: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-label">{label}</p>
      <h2 id={id}>
        <RichText value={title} />
      </h2>
    </div>
  );
}

export function TextNote({ children }: { children: ReactNode }) {
  return <div className="content-note">{children}</div>;
}
