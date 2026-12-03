import "./App.css";

function App() {
  return (
    <>
      <nav className="flex items-center justify-between px-8 py-6">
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
      <section className="px-8 py-20">
        <p className="text-sm uppercase tracking-wide text-accent">Front-end web developer</p>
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
      <section className="px-8 py-20">
        <h3>Projects</h3>
      </section>
    </>
  );
}

export default App;
