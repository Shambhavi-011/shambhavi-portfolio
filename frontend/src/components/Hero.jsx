import NetworkGraphic from "./NetworkGraphic";

function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-32 pb-12 sm:px-10 lg:min-h-svh lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pt-28">
        <div>
          <p className="font-mono text-xs tracking-widest text-signal">
            FULL-STACK DEVELOPMENT × INTEGRATIONS
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-5xl leading-[1.08] font-bold tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            Code. Create.
            <span className="mt-2 block bg-linear-to-r from-violet-400 to-signal bg-clip-text pb-2 text-transparent">
              Make it matter.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Hi, I'm <strong className="font-semibold text-white">Shambhavi</strong>{" "}
            — a Computer Science & AI undergraduate and Forward Deployed
            Engineer Intern at Wayhall, building integrations and web
            applications with Python, Django, Java, Spring Boot and React.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-700/40 transition-colors hover:bg-violet-500"
            >
              Explore my work ↓
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-slate-600 px-6 py-3.5 font-semibold text-slate-100 transition-colors hover:border-slate-400 hover:bg-white/5"
            >
              Get in touch
            </a>
          </div>

          <p className="mt-8 text-sm text-slate-400">Based in Saharanpur, India</p>
        </div>

        <NetworkGraphic />
      </div>
    </section>
  );
}

export default Hero;
