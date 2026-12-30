import { FiMail } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import projects from "./data/projects";

// Reusable card for one project, used in both the featured and "Also built" grids
function ProjectCard({ project }) {
  return (
    <div className="flex flex-col gap-6  rounded-lg border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md transition-all duration-300  hover:shadow-xl hover:border-white/20">
      <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
        <div className="rounded-lg overflow-hidden bg-white/1 aspect-video border border-white/5 transition-all duration-300 hover:scale-103 hover:shadow-lg hover:border-white/10">
          <img src={project.image} alt={project.title} className={`w-full h-full ${project.featured ? "object-cover object-top" : ""}`} loading="lazy" />
        </div>
      </a>

      <h3 className="text-xl font-bold">{project.title}</h3>
      <p className="flex-grow">{project.description}</p>
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-accent/20 px-3 py-1 text-xs text-accent">
            {tag}
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" aria-label={`View live demo of ${project.title}`} className="text-accent hover:underline transition hover:text-accent/80">
          Live Demo
        </a>
        <a href={project.sourceCode} target="_blank" rel="noopener noreferrer" aria-label={`View source code of ${project.title}`} className="text-accent hover:underline transition hover:text-accent/80">
          Source Code
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <div className="mx-auto max-w-4xl lg:max-w-7xl">
        <div className="pointer-events-none fixed top-40 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl lg:h-[36rem] lg:w-[36rem] lg:top-20 lg:left-2/3 lg:bg-accent/20 lg:blur-[120px] "> </div>

        {/* Nav */}
        <nav className="flex items-center justify-between px-5 py-6 sticky top-0 z-50 bg-linear-to-b from-bg to-bg/0 backdrop-blur-sm md:px-8">
          <a href="#" className="whitespace-nowrap lg:text-lg font-semibold">
            Victor Soto
          </a>
          <ul className="flex gap-4 text-accent  md:gap-6 lg:gap-10">
            <li>
              <a href="#projects" className="transition hover:text-accent/80">
                Projects
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-accent/80">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-accent/80">
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <main>
          {/* Hero */}
          <section className="mt-6 px-5 md:px-8 md:min-h-[600px] lg:min-h-[700px] justify-center flex flex-col">
            <p className="mb-4 text-sm uppercase tracking-wide text-accent">Front-end web developer</p>
            <h1 className="text-3xl font-bold md:text-5xl lg:max-w-4xl">I build React interfaces that make sense to real people.</h1>
            <p className="mt-7 text-slate-400 max-w-xl lg:max-w-2xl lg:text-lg">A decade of supporting clients taught me what frustrates users. I heard their feedback firsthand, so now I build clear, easy-to-use interfaces with React, Vite, and JavaScript. You can see my projects below, and next I'm learning SQL and PostgreSQL.</p>
            <div className="mt-12 flex gap-4">
              <a href="#projects" className="bg-accent text-bg font-bold px-5 py-3 rounded-lg transition hover:opacity-90">
                View projects
              </a>
              <a href="https://github.com/FixedBits" target="_blank" rel="noopener noreferrer" className="border border-accent text-accent font-bold px-5 py-3 rounded-lg transition hover:bg-accent/10">
                GitHub
              </a>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="px-5 pt-10 pb-20 scroll-mt-10 md:px-8">
            <h2 className="text-2xl font-bold">Projects</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter((project) => project.featured)
                .map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            <h3 className="mt-12 mb-4 text-xl font-bold">Also built</h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter((project) => !project.featured)
                .map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
            </div>
          </section>

          {/* About */}
          <section id="about" className="px-5 py-10 scroll-mt-10 md:px-8">
            <h2 className=" mb-4 text-2xl font-bold">About</h2>
            <p className="text-slate-400 lg:max-w-2xl">For a decade I supported clients using web apps and answered their questions in real time. That work built strong customer service skills, and it showed me where users get stuck, like unclear buttons, hidden steps, and not knowing what's been finished. I passed that feedback along, and now I build React interfaces that make those moments easier for users.</p>

            <h3 className="mt-6 mb-4 text-xl font-bold">Education</h3>
            <p className="text-slate-400 lg:max-w-2xl">Bachelor of Science in Web Development, Bellevue University, 2024 | GPA 4.0</p>
            <p className="text-slate-400 lg:max-w-2xl">Bachelor of Science in Psychology, University of Utah, 2017 | GPA 3.6</p>
          </section>

          {/* Contact */}
          <section id="contact" className=" px-5 py-10 scroll-mt-10 md:px-8">
            <h2 className="mb-4 text-2xl font-bold">Contact</h2>
            <p className="text-slate-400 mb-10 lg:max-w-2xl">I'm looking for a front-end role where I can keep building and growing on a team. If you'd like to talk, email me or find me on LinkedIn and GitHub.</p>
            <div className="flex gap-6">
              <a className="flex flex-col items-center gap-3 text-accent hover:underline transition hover:text-accent/80" href="mailto:connectwithsoto@outlook.com">
                <FiMail className="text-2xl" />
                <span>Email me</span>
              </a>
              <a className="flex flex-col items-center gap-3 text-accent hover:underline transition hover:text-accent/80" href="https://www.linkedin.com/in/victor-soto/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="text-2xl" />
                <span>LinkedIn</span>
              </a>
              <a className="flex flex-col items-center gap-3 text-accent hover:underline transition hover:text-accent/80 " href="https://github.com/FixedBits" target="_blank" rel="noopener noreferrer">
                <FaGithub className="text-2xl" />
                <span>GitHub</span>
              </a>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="text-sm px-4 py-6 text-center text-slate-400">&copy; {new Date().getFullYear()} Victor Soto. Built with React and Tailwind.</footer>
      </div>
    </>
  );
}

export default App;
