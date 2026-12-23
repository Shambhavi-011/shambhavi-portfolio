import { LINKEDIN_URL } from "../data/links";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Java", "Python", "SQL", "JavaScript"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: [
      "Spring Boot",
      "Spring Security",
      "JPA / Hibernate",
      "Django",
      "Celery",
      "FastAPI",
      "Flask",
      "Node.js",
      "Express",
    ],
  },
  {
    title: "Integrations",
    skills: ["Salesforce", "ArcGIS", "REST APIs", "Webhooks"],
  },
  {
    title: "Cloud — AWS",
    skills: ["Bedrock", "Pinpoint", "SNS", "SQS", "Lex", "Polly"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    title: "AI & Data",
    skills: ["LLMs", "RAG", "NLP", "Transformers", "NumPy", "Pandas"],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "JWT",
      "Postman",
      "Swagger / OpenAPI",
      "VS Code",
      "Render",
    ],
  },
  {
    title: "Core Fundamentals",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "System Design",
    ],
  },
];

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-8 py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          id="about-title"
          label="03 — ABOUT & SKILLS"
          title="The person behind"
          accent="the code."
        />
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="text-lg leading-8 text-slate-200">
            I'm <strong className="font-semibold text-white">Shambhavi</strong>, a
            Computer Science and Engineering undergraduate specializing in
            Artificial Intelligence at Meerut Institute of Engineering and
            Technology.
          </p>

          <p className="mt-5 leading-8 text-slate-300">
            I'm currently a Forward Deployed Engineer Intern at Wayhall,
            building integrations across Salesforce, ArcGIS and AWS for chat,
            SMS, WhatsApp and voice.
          </p>

          <p className="mt-5 leading-8 text-slate-300">
            I focus on REST APIs, webhooks and reliable backend systems. I have
            also built full-stack applications for IT support, task management
            and AI-powered data analysis.
          </p>

          <GlassCard className="mt-8 p-6">
            <h3 className="text-lg font-semibold text-white">
              A background in competitive Judo
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              CBSE National Level Judo Medallist and Open State Judo Medallist,
              Judo Federation of India.
            </p>
          </GlassCard>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block font-semibold text-violet-300 transition-colors hover:text-white"
          >
            Connect with me on LinkedIn ↗
          </a>
        </Reveal>

        <Reveal>
          <h3 className="text-2xl font-semibold tracking-tight text-white">
            My technical toolkit
          </h3>

          <div className="mt-6 divide-y divide-slate-500/20 border-y border-slate-500/20">
            {skillGroups.map((group) => (
              <div key={group.title} className="grid gap-3 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <h4 className="text-sm font-semibold text-slate-200 sm:pt-1.5">{group.title}</h4>

                <ul aria-label={group.title} className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="skill rounded-lg border border-violet-400/25 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-100"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
