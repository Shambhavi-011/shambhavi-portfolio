import { useEffect, useRef } from "react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const experiences = [
  {
    role: "Forward Deployed Engineer Intern, Integrations",
    company: "Wayhall (Upcrest Digital Inc.)",
    location: "Ontario, Canada · Remote",
    startDate: "2026-10",
    period: "October 2026 – Present",
    highlights: [
      "Engineered bi-directional Salesforce sync for Cases, Contacts and Attachments, and developed connector access controls and integration settings UIs.",
      "Built ArcGIS pipelines for geolocation and asset verification.",
      "Connected real-time webhooks, queues and AI workflows across Web Chat, SMS, WhatsApp and Voice using Python, Django, Celery, PostgreSQL and AWS.",
      "Implemented idempotent webhook handling, AI-boundary PII masking and multilingual state tracking for reliability and privacy.",
    ],
  },
  {
    role: "AI-ML Intern",
    company: "InAmigos Foundation",
    location: "Remote",
    startDate: "2026-08",
    period: "August 2026",
    highlights: [
      "Implemented and evaluated machine learning models on sample datasets using Python, including data preprocessing.",
      "Researched industrial applications of AI and machine learning through assignments and mini-projects.",
    ],
  },
];

const certificates = [
  {
    title: "AWS Certified Cloud Practitioner (CLF‑C02)",
    issuer: "Amazon Web Services",
    type: "Cloud Certification",
    link: "https://www.credly.com/badges/394ae8c0-2123-4abb-9cea-7739eea252b7/public_url",
  },
  {
    title: "Australia Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    type: "Job Simulation",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a4fbb4595b5502cbe2eb756_1783617974981_completion_certificate.pdf",
  },
  {
    title: "MongoDB Course Certificate",
    issuer: "MongoDB",
    type: "Database Learning",
    link: "https://learn.mongodb.com/c/f7Ljph2OSzG_C7dHTuov8w",
  },
];

// Fills the line and lights each dot as it passes 65% of the screen height.
function useTimelineProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const timeline = ref.current;
    let frame = 0;

    function update() {
      frame = 0;
      const marker = window.innerHeight * 0.65;
      const box = timeline.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (marker - box.top) / box.height));
      timeline.style.setProperty("--progress", progress);
      for (const item of timeline.querySelectorAll("[data-lit]")) {
        item.dataset.lit = item.getBoundingClientRect().top + 32 < marker;
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return ref;
}

function TimelineItem({ type, period, startDate, title, place, detail, children }) {
  return (
    <li data-lit="false" className="relative pl-9 sm:pl-14">
      <span
        aria-hidden="true"
        className="timeline-dot absolute top-7 left-0 h-4 w-4 rounded-full"
      />

      <Reveal>
        <GlassCard as="article" className="grid gap-x-10 gap-y-4 p-6 sm:p-8 lg:grid-cols-[13rem_1fr]">
          <div className="text-sm">
            <p className="font-semibold text-signal">{type}</p>
            <p className="mt-1 text-slate-300">
              {startDate ? <time dateTime={startDate}>{period}</time> : period}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">{title}</h3>
            <p className="mt-2 font-medium text-violet-300">{place}</p>
            <p className="mt-1 text-sm text-slate-400">{detail}</p>
            {children}
          </div>
        </GlassCard>
      </Reveal>
    </li>
  );
}

function Journey() {
  const timelineRef = useTimelineProgress();

  return (
    <section id="journey" aria-labelledby="journey-title" className="scroll-mt-8 py-16 sm:py-24">
      <Reveal>
        <SectionHeading
          id="journey-title"
          label="04 — MY JOURNEY"
          title="Learning through"
          accent="experience."
        >
          My education, internship experience and continued learning across
          software development, AI and cloud technology.
        </SectionHeading>
      </Reveal>

      <div ref={timelineRef} className="relative mt-12">
        <div aria-hidden="true" className="absolute inset-y-7 left-[7px] w-0.5 bg-slate-700">
          <div className="timeline-fill h-full w-full" />
        </div>

        <ol className="space-y-6">
          {experiences.map((experience) => (
            <TimelineItem
              key={experience.company}
              type="Internship"
              period={experience.period}
              startDate={experience.startDate}
              title={experience.role}
              place={experience.company}
              detail={experience.location}
            >
              <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-300 marker:text-violet-400">
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </TimelineItem>
          ))}

          <TimelineItem
            type="Undergraduate"
            period="Expected 2027"
            title="B.Tech in Computer Science & Engineering"
            place="Meerut Institute of Engineering and Technology, Meerut"
            detail="Specialization: Artificial Intelligence"
          />

          <TimelineItem
            type="School education"
            period="2020 – 2023"
            title="Pinewood School"
            place="CBSE"
            detail="Saharanpur"
          >
            <dl className="mt-5 flex gap-10">
              <div>
                <dt className="text-sm text-slate-400">Class XII</dt>
                <dd className="mt-1 text-2xl font-bold text-white">90.4%</dd>
              </div>
              <div>
                <dt className="text-sm text-slate-400">Class X</dt>
                <dd className="mt-1 text-2xl font-bold text-white">94.52%</dd>
              </div>
            </dl>
          </TimelineItem>
        </ol>
      </div>

      <div id="certifications" className="mt-20 scroll-mt-8 outline-none">
        <Reveal>
          <h3 className="text-2xl font-bold tracking-tight text-white">
            Certifications & learning
          </h3>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {certificates.map((certificate) => (
              <GlassCard as="article" key={certificate.title} className="flex flex-col p-6">
                <p className="text-sm font-medium text-signal">{certificate.type}</p>
                <h4 className="mt-3 text-lg leading-7 font-semibold text-white">
                  {certificate.title}
                </h4>
                <p className="mt-2 mb-6 text-sm text-slate-400">{certificate.issuer}</p>

                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View credential: ${certificate.title}`}
                  className="mt-auto self-start text-sm font-semibold text-violet-300 transition-colors hover:text-white"
                >
                  View credential ↗
                </a>
              </GlassCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Journey;
