import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import CommandMenu from "./components/CommandMenu";
import { GITHUB_URL, LINKEDIN_URL } from "./data/links";

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
];

const footerLink = "text-slate-300 transition-colors hover:text-white";

function App() {
  return (
    <div className="relative isolate min-h-screen">
      <div aria-hidden="true" className="aurora" />

      <header className="fixed inset-x-0 top-0 z-20 mx-auto max-w-7xl px-4 pt-4 sm:px-8">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between gap-4 rounded-2xl border border-slate-500/25 bg-ink/80 py-3 pr-3 pl-5 backdrop-blur-xl"
        >
          <a
            href="#home"
            className="flex items-center gap-2 font-bold tracking-tight text-white sm:text-lg"
          >
            <span className="text-violet-400">{"</>"}</span>
            SHAMBHAVI.
          </a>

          <div className="flex items-center gap-6 text-sm">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hidden font-medium text-slate-300 transition-colors hover:text-white md:inline"
              >
                {item.label}
              </a>
            ))}

            <CommandMenu />

            <a
              href="#contact"
              className="hidden min-h-10 items-center rounded-full bg-violet-600 px-5 font-semibold text-white transition-colors hover:bg-violet-500 md:flex"
            >
              Let's connect
            </a>
          </div>
        </nav>
      </header>

      <main>
        <Hero />

        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <Projects />
          <About />
          <Journey />
          <Contact />
        </div>
      </main>

      <footer className="border-t border-slate-500/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="text-slate-400">© {new Date().getFullYear()} Shambhavi.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={footerLink}>
              GitHub ↗
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={footerLink}>
              LinkedIn ↗
            </a>
            <a href="#home" className={footerLink}>
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
