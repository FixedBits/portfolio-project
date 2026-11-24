import "./App.css";

function App() {
  return (
    <>
      <nav className="flex items-center justify-between px-8 py-6">
        <a href="#">Victor Soto</a>
        <ul className="flex gap-6 text-slate-400">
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
      <h1 className="sm:text-3xl md:text-4xl text-2xl">Portfolio Page</h1>
    </>
  );
}

export default App;
