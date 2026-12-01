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
      </section>
      <section className="px-8 py-20">
        <p className="text-sm uppercase tracking-wide text-accent">Test-Front-end w</p>
        <h1 className="text-3xl md:text-6xl font-bold">Test</h1>
      </section>
    </>
  );
}

export default App;
