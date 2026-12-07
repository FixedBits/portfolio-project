import "./App.css";

const projects = [
  {
    id: 1,
    title: "CRM Client Dashboard",
    description: "Multi-page client dashboard with charts, activity feed, client records, and reports, including add, edit, and delete.",
    tags: ["React", "React Router", "Recharts"],
    liveDemo: "https://fixedbits.github.io/client-dashboard/",
    sourceCode: "https://github.com/FixedBits/client-dashboard",
  },
  {
    id: 2,
    title: "Financial Tracker",
    description: "Track income and expenses with filters, editing, and saved data that stays after a refresh.",
    tags: ["React", "localStorage"],
    liveDemo: "https://fixedbits.github.io/financial-tracker/",
    sourceCode: "https://github.com/FixedBits/financial-tracker",
  },
  {
    id: 3,
    title: "React Q&A Knowledge Base",
    description: "Searchable question and answer cards covering React concepts, with live filtering.",
    tags: ["React", "Vite"],
    liveDemo: "https://fixedbits.github.io/react-qa-knowledge-base/",
    sourceCode: "https://github.com/FixedBits/react-qa-knowledge-base",
  },
  {
    id: 4,
    title: "UI Showcase",
    description: "Component showcase in plain HTML, CSS, and JavaScript, with an accessible modal and scroll-in animations.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveDemo: "https://fixedbits.github.io/ui-showcase/",
    sourceCode: "https://github.com/FixedBits/ui-showcase",
  },
  {
    id: 5,
    title: "Todo App",
    description: "A fundamentals project built with plain HTML, CSS, and JavaScript, saving tasks in local storage.",
    tags: ["HTML", "CSS", "JavaScript", "localStorage"],
    liveDemo: "https://fixedbits.github.io/local-to-do-list/",
    sourceCode: "https://github.com/FixedBits/local-to-do-list",
  },
];

function ProjectCard({ project }) {
  return (
    <div className="flex flex-col gap-6 rounded-lg border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md">
      <h3 className="text-xl font-bold">{project.title}</h3>
      <p>{project.description}</p>
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-accent/20 px-3 py-1 text-xs text-accent">
            {tag}
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          Live Demo
        </a>
        <a href={project.sourceCode} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          Source Code
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <div className="mx-auto max-w-4xl">
        <nav className="flex items-center justify-between px-8 py-6 sticky top-0 z-50 bg-linear-to-b from-bg to-bg/0 backdrop-blur-sm">
          <a href="#">Victor Soto</a>
          <ul className="flex gap-6 text-accent">
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <section className="px-8 pt-20 pb-10">
          <p className="mb-3 text-sm uppercase tracking-wide text-accent">Front-end web developer</p>
          <h1 className="text-3xl md:text-6xl font-bold">I build React interfaces that make sense to real people.</h1>
          <p className="mt-4 text-slate-400 max-w-xl">A decade of helping clients through the bugs and confusing screens of a web app taught me what frustrates users. Now I build interfaces that avoid those problems, with React, JavaScript, and a psychology background.</p>
          <div className="mt-6 flex gap-4">
            <a href="#projects" className="bg-accent text-bg font-semibold px-5 py-3 rounded-lg">
              View projects
            </a>
            <a href="https://github.com/FixedBits" target="_blank" rel="noopener noreferrer" className="border border-accent text-accent font-semibold px-5 py-3 rounded-lg">
              GitHub
            </a>
          </div>
        </section>
        <section id="projects" className="px-8 pt-10 pb-20">
          <h2 className="text-2xl font-bold">Projects</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
        <section id="about" className="px-8 py-20">
          <h2 className=" mb-4 text-2xl font-bold">About</h2>
          <p className="text-slate-400">Psychology taught me that an idea only counts once someone else can test it and get the same result. I bring that mindset to code: I write things that are easy to review, question my own changes, and verify that they work instead of assuming.</p>
          <p className="mt-4 text-slate-400">A decade in client support showed me where interfaces fail people. The most important action looks like plain text, required steps are buried, and users can't tell what they've finished. I build with those lessons in mind.</p>
        </section>
        <section id="contact" className=" px-8 py-20">
          <h2 className="mb-4 text-2xl font-bold">Contact</h2>
          <p className="text-slate-400">I'm looking for a front-end role where I can keep building and growing on a team. If you'd like to talk, email me or find me on LinkedIn and GitHub.</p>

          <div className="mt-6 flex gap-4">
            <a href="mailto:living@gmail.com" className="text-accent underline">
              Email me
            </a>
            <a href="https://www.linkedin.com/in/victor-soto/" target="_blank" rel="noopener noreferrer" className="text-accent underline">
              LinkedIn
            </a>
            <a href="https://github.com/FixedBits" target="_blank" rel="noopener noreferrer" className="text-accent underline">
              GitHub
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
