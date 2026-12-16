import Perseus from "./Perseus";

const github = "https://github.com/ArkXero";
const linkedin = "https://www.linkedin.com/in/ronit-singh-7b8011397";

const projects = [
  {
    name: "BodyMaps",
    id: "bodymaps",
    summary: "I worked on Live Rooms, where researchers review CT scans and annotate them together.",
    repo: "https://github.com/BodyMaps/BodyMaps-website",
    site: "https://bodymaps.wse.jhu.edu/",
    prototype: github + "/BodyMaps-CT-Viewer",
  },
  {
    name: "Civic Cycle",
    id: "civic",
    summary: "Searchable summaries and email updates from Fairfax County School Board meetings.",
    repo: github + "/civic-cycle",
    site: "https://civiccycle.net",
  },
  {
    name: "Ariadne",
    id: "ariadne",
    summary: "A command-line tool for comparing coding agents on tasks from your own repository.",
    repo: github + "/Ariadne",
  },
  {
    name: "TJMUN",
    id: "tjmun",
    summary: "I updated TechMUN registration and committee pages for TJ’s Model United Nations club.",
    repo: "https://github.com/MasterPotter/tjmun-website",
    site: "https://tjmun.org",
  },
];

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      {projects.map((project) => (
        <article key={project.id} className={project.id}>
          <h3>
            <a href={project.site ?? project.repo} target="_blank" rel="noreferrer">
              {project.name}
            </a>
          </h3>
          <p>{project.summary}</p>
          {project.site && (
            <div className="links">
              {project.prototype && (
                <a href={project.prototype} target="_blank" rel="noreferrer">CT viewer prototype</a>
              )}
              <a href={project.repo} target="_blank" rel="noreferrer" aria-label={project.name + " on GitHub"}>
                GitHub
              </a>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="intro">
        <Perseus />
        <div className="intro">
          <h1 id="intro">Ronit Singh</h1>
          <p className="school">TJHSST, Class of 2028</p>
          <p className="bio">I build tools to explore CT scans, follow school board decisions, and compare AI agents.</p>
        </div>
      </section>
      <Work />
      <footer>
        <a href={github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={github + "?tab=repositories"} target="_blank" rel="noreferrer">All repositories</a>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </footer>
    </main>
  );
}
