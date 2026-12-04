import "./App.css";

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
        <section id="projects" className="px-8 py-20">
          <h2 className="text-2xl font-bold">Projects</h2>
          <div className="mt-6 flex flex-col gap-6 rounded-lg border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md">
            <h3 className="text-xl font-bold">CRM Client Dashboard</h3>
            <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
            <div>
              <ul className="flex gap-2">
                <li className="rounded-full bg-accent/20 text-accent px-3 py-1"> React</li>
                <li className="rounded-full bg-accent/20 text-accent px-3 py-1"> React Router </li>
                <li className="rounded-full bg-accent/20 text-accent px-3 py-1"> Recharts</li>
              </ul>
            </div>
            <div className="flex gap-4">
              <a href="https://fixedbits.github.io/client-dashboard/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live Demo
              </a>
              <a href="https://github.com/FixedBits/client-dashboard" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Source Code
              </a>
            </div>
          </div>{" "}
          <div className="mt-6 gap-6 flex flex-col border border-accent/50 rounded-lg p-6">
            <h3 className="text-xl font-bold">Financial Tracker</h3>
            <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
            <div className="flex gap-4">
              <a href="https://fixedbits.github.io/financial-tracker/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live Demo
              </a>
              <a href="https://github.com/FixedBits/financial-tracker" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Source Code
              </a>
            </div>
          </div>{" "}
          <div className="mt-6 gap-6 flex flex-col border border-accent/50 rounded-lg p-6">
            <h3 className="text-xl font-bold">React QA-Knowledge Base</h3>
            <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
            <div className="flex gap-4">
              <a href="https://fixedbits.github.io/client-dashboard/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live Demo
              </a>
              <a href="https://github.com/FixedBits/client-dashboard" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Source Code
              </a>
            </div>
          </div>{" "}
          <div className="mt-6 gap-6 flex flex-col border border-accent/50 rounded-lg p-6">
            <h3 className="text-xl font-bold">UI Showcase</h3>
            <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
            <div className="flex gap-4">
              <a href="https://fixedbits.github.io/client-dashboard/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live Demo
              </a>
              <a href="https://github.com/FixedBits/client-dashboard" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Source Code
              </a>
            </div>
          </div>
          <div className="mt-6 gap-6 flex flex-col border border-accent/50 rounded-lg p-6">
            <h3 className="text-xl font-bold">Todo App</h3>
            <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
            <div className="flex gap-4">
              <a href="https://fixedbits.github.io/client-dashboard/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live Demo
              </a>
              <a href="https://github.com/FixedBits/client-dashboard" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Source Code
              </a>
            </div>
          </div>
        </section>
        <section id="about" className="px-8 py-20">
          <h2 className="text-2xl font-bold">About</h2>
          <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
        </section>
        <section id="contact" className="px-8  py-20">
          <h2 className="text-2xl font-bold">Contact</h2>
          <p>lorem ipsum Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod at vel doloribus quisquam nam quasi sit sunt eius nobis, illum quidem officia possimus, impedit delectus expedita tempora odio cumque sapiente?</p>
        </section>
      </div>
    </>
  );
}

export default App;
