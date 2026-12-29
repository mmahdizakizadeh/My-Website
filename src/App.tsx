import { useEffect, useMemo, useState } from "react";
import { SiteProvider, useSite } from "./context/SiteContext";
import {
  About,
  Articles,
  Contact,
  Experience,
  Footer,
  MainLayout,
  Hero,
  NamePlate,
  Philosophy,
  Projects,
  RevealEffects,
  TextNote,
} from "./components/SiteComponents";

type Route = {
  view: "home" | "projects" | "articles" | "project" | "article";
  slug?: string;
};
const projectRecords = [
  {
    slug: "interactive-web",
    titleKey: "projects.item1.title",
    categoryKey: "projects.item1.category",
    id: 1,
  },
  {
    slug: "personal-interface",
    titleKey: "projects.item2.title",
    categoryKey: "projects.item2.category",
    id: 2,
  },
  {
    slug: "creative-system",
    titleKey: "projects.item3.title",
    categoryKey: "projects.item3.category",
    id: 3,
  },
];
const articleRecords = [
  {
    slug: "simple-interfaces",
    titleKey: "articles.item1.title",
    categoryKey: "articles.category1",
    category: "Design",
    date: "2026-09-05",
    dateLabel: "05 Sep 2026",
    id: 1,
  },
  {
    slug: "small-web-projects",
    titleKey: "articles.item2.title",
    categoryKey: "articles.category2",
    category: "Development",
    date: "2026-08-28",
    dateLabel: "28 Aug 2026",
    id: 2,
  },
  {
    slug: "systems-thinking",
    titleKey: "articles.item3.title",
    categoryKey: "articles.category3",
    category: "Engineering",
    date: "2026-08-12",
    dateLabel: "12 Aug 2026",
    id: 3,
  },
];

function getRoute(): Route {
  const params = new URLSearchParams(window.location.search);
  if (params.has("project"))
    return { view: "project", slug: params.get("project") ?? "" };
  if (params.has("article"))
    return { view: "article", slug: params.get("article") ?? "" };
  const view = params.get("view");
  if (view === "projects" || view === "articles") return { view };
  return { view: "home" };
}

function useRoute() {
  const [route, setRoute] = useState<Route>(getRoute);
  useEffect(() => {
    const onPop = () => setRoute(getRoute());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const navigate = (next: Route) => {
    const params = new URLSearchParams();
    if (next.view === "project") params.set("project", next.slug ?? "");
    else if (next.view === "article") params.set("article", next.slug ?? "");
    else if (next.view !== "home") params.set("view", next.view);
    const query = params.toString();
    window.history.pushState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
    );
    setRoute(next);
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };
  return { route, navigate };
}

function Skills() {
  const { t } = useSite();
  const skills = [
    {
      title: t("enhanced.skillFrontend"),
      items: ["HTML", "CSS", "JavaScript", "React"],
      number: "01",
    },
    {
      title: t("enhanced.skillDesign"),
      items: ["Interface Design", "User Experience"],
      number: "02",
    },
    {
      title: t("enhanced.skillEngineering"),
      items: ["Engineering Principles", "Analysis", "Fluid Mechanics"],
      number: "03",
    },
    {
      title: t("enhanced.skillSystems"),
      items: ["Systems Thinking", "Problem Solving"],
      number: "04",
    },
  ];
  return (
    <section
      className="enhanced-skills section container"
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <p className="section-label">{t("enhanced.skillsLabel")}</p>
        <h2
          id="skills-title"
          dangerouslySetInnerHTML={{ __html: t("enhanced.skillsTitle") }}
        />
      </div>
      <p className="skills-intro">{t("enhanced.skillsIntro")}</p>
      <div className="skills-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.number}>
            <span className="skill-number">{skill.number}</span>
            <h3>{skill.title}</h3>
            <ul>
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Home({ navigate }: { navigate: (route: Route) => void }) {
  const { t } = useSite();
  return (
    <>
      <NamePlate />
      <Hero />
      <Philosophy />
      <About />
      <Skills />
      <Experience />
      <Projects
        enhanced
        onProjectClick={(slug) => navigate({ view: "project", slug })}
      />
      <div className="enhanced-link-row container">
        <button
          className="simple-link"
          onClick={() => navigate({ view: "projects" })}
        >
          {t("enhanced.exploreProjects")} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <Articles
        enhanced
        onArticleClick={(slug) => navigate({ view: "article", slug })}
      />
      <div className="enhanced-link-row container">
        <button
          className="simple-link"
          onClick={() => navigate({ view: "articles" })}
        >
          {t("enhanced.exploreArticles")} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <Contact />
    </>
  );
}

function ProjectsIndex({ navigate }: { navigate: (route: Route) => void }) {
  const { t, language } = useSite();
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const categories = useMemo(
    () => Array.from(new Set(projectRecords.map((p) => p.categoryKey))),
    [],
  );
  const filtered = useMemo(
    () =>
      projectRecords
        .filter((p) => filter === "all" || p.categoryKey === filter)
        .sort((a, b) =>
          sort === "za"
            ? t(b.titleKey).localeCompare(t(a.titleKey), language)
            : sort === "az"
              ? t(a.titleKey).localeCompare(t(b.titleKey), language)
              : a.id - b.id,
        ),
    [filter, sort, t, language],
  );
  return (
    <section className="detail-page section container">
      <button className="back-link" onClick={() => navigate({ view: "home" })}>
        ← {t("enhanced.back")}
      </button>
      <div className="section-heading">
        <p className="section-label">04 / {t("projects.label")}</p>
        <h1>{t("enhanced.projectsPageTitle")}</h1>
      </div>
      <div className="filter-toolbar">
        <div className="filter-group">
          <span className="filter-label">{t("enhanced.filterLabel")}</span>
          <div className="filter-options">
            <button
              className={
                filter === "all" ? "filter-chip active" : "filter-chip"
              }
              onClick={() => setFilter("all")}
            >
              {t("enhanced.projectsAll")}
            </button>
            {categories.map((categoryKey) => (
              <button
                key={categoryKey}
                className={
                  filter === categoryKey ? "filter-chip active" : "filter-chip"
                }
                onClick={() => setFilter(categoryKey)}
              >
                {t(categoryKey)}
              </button>
            ))}
          </div>
        </div>
        <label className="sort-control">
          <span>{t("enhanced.sortLabel")}</span>
          <select
            value={sort}
            onChange={(e: { currentTarget: HTMLSelectElement }) =>
              setSort(e.currentTarget.value)
            }
          >
            <option value="newest">{t("enhanced.sortNewest")}</option>
            <option value="az">{t("enhanced.sortAZ")}</option>
            <option value="za">{t("enhanced.sortOldest")}</option>
          </select>
        </label>
      </div>
      <div className="project-index-grid">
        {filtered.map((p) => (
          <article className="project-index-card" key={p.slug}>
            <button
              className="project-index-open"
              onClick={() => navigate({ view: "project", slug: p.slug })}
            >
              <span
                className={`project-image ${p.id === 1 ? "project-one" : p.id === 2 ? "project-two" : "project-three"}`}
              >
                <span>{String(p.id).padStart(2, "0")}</span>
                <i />
              </span>
              <span className="project-info">
                <span>
                  <strong>{t(p.titleKey)}</strong>
                  <small>{t(p.categoryKey)}</small>
                </span>
                <span className="project-arrow">↗</span>
              </span>
            </button>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p>{t("enhanced.noResults")}</p>}
    </section>
  );
}

function ArticlesIndex({ navigate }: { navigate: (route: Route) => void }) {
  const { t } = useSite();
  return (
    <section className="detail-page section container">
      <button className="back-link" onClick={() => navigate({ view: "home" })}>
        ← {t("enhanced.back")}
      </button>
      <div className="section-heading">
        <p className="section-label">05 / {t("articles.label")}</p>
        <h1>{t("enhanced.articlesPageTitle")}</h1>
      </div>
      <ul className="articles-list">
        {articleRecords.map((a) => (
          <li key={a.slug}>
            <button
              className="article article-button"
              onClick={() => navigate({ view: "article", slug: a.slug })}
            >
              <span className="article-number">
                {String(a.id).padStart(2, "0")}
              </span>
              <span>
                <small>
                  {t(a.categoryKey)} ·{" "}
                  <time dateTime={a.date}>{a.dateLabel}</time>
                </small>
                <strong>{t(a.titleKey)}</strong>
              </span>
              <span className="article-arrow">↗</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProjectDetail({
  slug,
  navigate,
}: {
  slug: string;
  navigate: (route: Route) => void;
}) {
  const { t } = useSite();
  const project = projectRecords.find((p) => p.slug === slug);
  if (!project) return <NotFound navigate={navigate} />;
  return (
    <article className="detail-page section container">
      <button
        className="back-link"
        onClick={() => navigate({ view: "projects" })}
      >
        ← {t("enhanced.projectsPageTitle")}
      </button>
      <p className="section-label">
        PROJECT / {String(project.id).padStart(2, "0")}
      </p>
      <h1 className="detail-title">{t(project.titleKey)}</h1>
      <p className="detail-category">
        {t("enhanced.projectCategory")}: {t(project.categoryKey)}
      </p>
      <div
        className={`detail-art project-image ${project.id === 1 ? "project-one" : project.id === 2 ? "project-two" : "project-three"}`}
      >
        <span>{String(project.id).padStart(2, "0")}</span>
        <i />
      </div>
      <h2>{t("enhanced.details")}</h2>
      <TextNote>{t("enhanced.sourceNote")}</TextNote>
    </article>
  );
}

function ArticleDetail({
  slug,
  navigate,
}: {
  slug: string;
  navigate: (route: Route) => void;
}) {
  const { t } = useSite();
  const article = articleRecords.find((a) => a.slug === slug);
  if (!article) return <NotFound navigate={navigate} />;
  return (
    <article className="detail-page section container article-detail">
      <button
        className="back-link"
        onClick={() => navigate({ view: "articles" })}
      >
        ← {t("enhanced.articlesPageTitle")}
      </button>
      <p className="section-label">
        JOURNAL / {String(article.id).padStart(2, "0")}
      </p>
      <h1 className="detail-title">{t(article.titleKey)}</h1>
      <p className="detail-category">
        {t(article.categoryKey)} ·{" "}
        <time dateTime={article.date}>{article.dateLabel}</time>
      </p>
      <div className="article-detail-rule" />
      <h2>{t("enhanced.articleDetails")}</h2>
      <TextNote>{t("enhanced.articleNote")}</TextNote>
    </article>
  );
}

function NotFound({ navigate }: { navigate: (route: Route) => void }) {
  const { t } = useSite();
  return (
    <section className="detail-page section container">
      <h1>404</h1>
      <p>{t("enhanced.noResults")}</p>
      <button className="back-link" onClick={() => navigate({ view: "home" })}>
        {t("enhanced.home")}
      </button>
    </section>
  );
}

function EnhancedPortfolio() {
  const { route, navigate } = useRoute();
  const { t } = useSite();
  useEffect(() => {
    const project = projectRecords.find((item) => item.slug === route.slug);
    const article = articleRecords.find((item) => item.slug === route.slug);
    const title =
      route.view === "project"
        ? `${project ? t(project.titleKey) : t("enhanced.details")} — MMahdi Zakizadeh`
        : route.view === "article"
          ? `${article ? t(article.titleKey) : t("enhanced.articleDetails")} — MMahdi Zakizadeh`
          : route.view === "projects"
            ? `${t("enhanced.projectsPageTitle")} — MMahdi Zakizadeh`
            : route.view === "articles"
              ? `${t("enhanced.articlesPageTitle")} — MMahdi Zakizadeh`
              : t("page.title");
    document.title = title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (description)
      description.content =
        route.view === "home" ? t("meta.description") : title;
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (canonical)
      canonical.href =
        route.view === "home"
          ? "https://mmahdizakizadeh.github.io/My-Website/"
          : window.location.href;
    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    if (ogTitle) ogTitle.content = title;
    const ogDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    if (ogDescription) ogDescription.content = description?.content ?? title;
  }, [route, t]);
  return (
    <>
      <MainLayout>
        <main>
          {route.view === "home" && <Home navigate={navigate} />}
          {route.view === "projects" && <ProjectsIndex navigate={navigate} />}
          {route.view === "articles" && <ArticlesIndex navigate={navigate} />}
          {route.view === "project" && (
            <ProjectDetail slug={route.slug ?? ""} navigate={navigate} />
          )}
          {route.view === "article" && (
            <ArticleDetail slug={route.slug ?? ""} navigate={navigate} />
          )}
        </main>
      </MainLayout>
      <Footer />
      <RevealEffects />
    </>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <EnhancedPortfolio />
    </SiteProvider>
  );
}
