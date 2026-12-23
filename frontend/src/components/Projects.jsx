import { useState } from "react";
import { projects } from "../data/projects";
import { GITHUB_URL } from "../data/links";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const filters = ["All", "Java", "Full Stack", "AI"];

function ProjectCard({ project }) {
  return (
    <GlassCard as="article" tilt className="flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-signal">{project.category}</span>
        <span className="font-mono text-sm text-slate-400">/{project.id}</span>
      </div>

      <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">{project.title}</h3>

      <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>

      <ul aria-label={`${project.title} technologies`} className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="skill rounded-lg border border-slate-500/30 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
          >
            {technology}
          </li>
        ))}
      </ul>

      <ul className="my-7 space-y-3">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
            />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-500/20 pt-5">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live demo of ${project.title}`}
            className="rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
          >
            Live demo ↗
          </a>
        )}

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source code of ${project.title} on GitHub`}
          className="rounded-lg border border-slate-600 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-400 hover:bg-white/5"
        >
          Source code ↗
        </a>
      </div>
    </GlassCard>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.groups.includes(activeFilter)
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-8 py-16 sm:py-24">
      <Reveal>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-title"
            label="02 — SELECTED WORK"
            title="Ideas turned into"
            accent="applications."
          >
            A selection of my work across Java full-stack development, web
            applications and AI-powered tools.
          </SectionHeading>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-semibold text-violet-300 transition-colors hover:text-white"
          >
            Explore GitHub ↗
          </a>
        </div>

        <div role="group" aria-label="Filter projects by category" className="mt-9 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              aria-controls="project-results"
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "border-violet-500 bg-violet-600 text-white"
                  : "border-slate-600 text-slate-300 hover:border-slate-400 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </Reveal>

      <p role="status" className="sr-only">
        {`Showing ${visibleProjects.length} ${visibleProjects.length === 1 ? "project" : "projects"}.`}
      </p>

      <Reveal className="mt-8">
        <div id="project-results" className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Projects;
