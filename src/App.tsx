import { useRef } from "react";
import Perseus from "./Perseus";
import civicCycleIcon from "../favicon.png";
import bodyMapsIcon from "./assets/bodymaps.svg";
import tjmunIcon from "./assets/tjmun.png";

const github = "https://github.com/ArkXero";
const linkedin = "https://www.linkedin.com/in/ronit-singh-7b8011397";

function AriadneMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-[54%] w-[54%]"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 49.5 31.8 12l20.2 37.5M20 36h24"
        stroke="currentColor"
        strokeWidth="4.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 19.5c7-7.8 14.7 3 21.8-2.8 7.1-5.9 12.9-2.4 21.2 4.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="1 6"
      />
      <circle cx="9.5" cy="19.5" r="2.7" fill="currentColor" />
      <circle cx="52.5" cy="21.5" r="2.7" fill="currentColor" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 1024 1024" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M512 0C229.12 0 0 229.12 0 512c0 226.56 146.56 417.92 350.08 485.76 25.6 4.48 35.2-10.88 35.2-24.32 0-12.16-.64-52.48-.64-95.36-128.64 23.68-161.92-31.36-172.16-60.16-5.76-14.72-30.72-60.16-52.48-72.32-17.92-9.6-43.52-33.28-.64-33.92 40.32-.64 69.12 37.12 78.72 52.48 46.08 77.44 119.68 55.68 149.12 42.24 4.48-33.28 17.92-55.68 32.64-68.48-113.92-12.8-232.96-56.96-232.96-252.8 0-55.68 19.84-101.76 52.48-137.6-5.12-12.8-23.04-65.28 5.12-135.68 0 0 42.88-13.44 140.8 52.48 40.96-11.52 84.48-17.28 128-17.28s87.04 5.76 128 17.28c97.92-66.56 140.8-52.48 140.8-52.48 28.16 70.4 10.24 122.88 5.12 135.68 32.64 35.84 52.48 81.28 52.48 137.6 0 196.48-119.68 240-233.6 252.8 18.56 16 34.56 46.72 34.56 94.72 0 68.48-.64 123.52-.64 140.8 0 13.44 9.6 29.44 35.2 24.32C877.44 929.92 1024 737.92 1024 512 1024 229.12 794.88 0 512 0"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 256 256"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid"
    >
      <path
        fill="currentColor"
        d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="h-[1.1rem] w-[1.1rem] fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

const projects = [
  {
    name: "BodyMaps",
    icon: <img src={bodyMapsIcon} alt="" />,
    summary: "Collaborative CT scan review in the browser.",
    contribution: "I worked on Live Rooms, where researchers can review CT scans together. I helped keep annotations in sync and fixed how the viewer loads a new scan between cases.",
    stack: "React, TypeScript, Flask",
    repo: "https://github.com/BodyMaps/BodyMaps-website",
    site: "https://bodymaps.wse.jhu.edu/",
    prototype: github + "/BodyMaps-CT-Viewer",
  },
  {
    name: "Civic Cycle",
    icon: <img className="civic-logo" src={civicCycleIcon} alt="" />,
    summary: "Searchable summaries of Fairfax County School Board meetings.",
    contribution: "I built Civic Cycle so families can follow school board decisions without watching hours of video. They can read summaries online or get them by email.",
    stack: "Next.js, TypeScript, PostgreSQL",
    repo: github + "/civic-cycle",
    site: "https://civiccycle.net",
  },
  {
    name: "Ariadne",
    icon: <AriadneMark />,
    summary: "A command-line tool for comparing coding agents.",
    contribution: "I built Ariadne to test coding agents on tasks from my own repositories. It can run agents in separate Git worktrees so I can compare the changes side by side.",
    stack: "TypeScript, Node.js, Git",
    repo: github + "/Ariadne",
  },
  {
    name: "TJMUN",
    icon: <img src={tjmunIcon} alt="" />,
    summary: "The home of TJ’s Model United Nations club and TechMUN.",
    contribution: "I worked on the club website and updated TechMUN’s registration and committee pages so delegates can find their committee, background guide, and conference information.",
    stack: "HTML, CSS, JavaScript",
    repo: "https://github.com/MasterPotter/tjmun-website",
    site: "https://tjmun.org",
  },
];

type Project = (typeof projects)[number];

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      <a href={project.repo} target="_blank" rel="noreferrer" aria-label={project.name + " code on GitHub"}>
        <GithubIcon /> Code
      </a>
      {project.site && (
        <a href={project.site} target="_blank" rel="noreferrer" aria-label={project.name + " site"}>
          Site <ArrowIcon />
        </a>
      )}
    </div>
  );
}

function ProjectBubble({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <span className="bubble">{project.icon}</span>
        {project.name}
      </button>
      <dialog
        ref={dialog}
        aria-label={project.name}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="details">
          <button className="close" aria-label="Close project" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m5 5 14 14M5 19 19 5" />
            </svg>
          </button>
          <span className="bubble">{project.icon}</span>
          <h2>{project.name}</h2>
          <p>{project.contribution}</p>
          <p className="stack">{project.stack}</p>
          <ProjectLinks project={project} />
          {project.prototype && (
            <a className="prototype" href={project.prototype} target="_blank" rel="noreferrer">
              View my CT viewer prototype <ArrowIcon />
            </a>
          )}
        </div>
      </dialog>
    </>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Selected work</h2>
        <a href={github + "?tab=repositories"} target="_blank" rel="noreferrer">All repositories <ArrowIcon /></a>
      </div>
      {projects.map((project, index) => (
        <article key={project.name}>
          <span className="number" aria-hidden="true">0{index + 1}</span>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <ProjectLinks project={project} />
        </article>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <>
      <header id="top">
        <a className="brand" href="#top" aria-label="RS, Ronit Singh home">RS<span aria-hidden="true">✦</span></a>
        <nav aria-label="Main">
          <a href="#work">Projects</a>
          <a href={github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
        </nav>
      </header>
      <main>
        <section className="hero" aria-labelledby="intro">
          <Perseus />
          <div className="intro">
            <p className="school">TJHSST <span>/</span> Class of 2028</p>
            <h1 id="intro">Ronit Singh</h1>
            <p className="bio">I build tools to explore CT scans, follow school board decisions, and compare AI agents.</p>
            <div className="dock" role="group" aria-label="Featured project details">
              {projects.map((project) => <ProjectBubble key={project.name} project={project} />)}
            </div>
          </div>
        </section>
        <Work />
      </main>
      <footer>
        <a href={github} target="_blank" rel="noreferrer"><GithubIcon /> @ArkXero</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
