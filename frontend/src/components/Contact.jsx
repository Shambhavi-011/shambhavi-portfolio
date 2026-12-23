import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../data/links";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const contactLinks = [
  { title: "Email", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { title: "LinkedIn", value: "Connect professionally", href: LINKEDIN_URL, external: true },
  { title: "GitHub", value: "Explore my repositories", href: GITHUB_URL, external: true },
];

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-8 py-16 sm:py-24">
      <Reveal>
        <GlassCard className="p-6 sm:p-10 lg:p-14">
          <SectionHeading
            id="contact-title"
            label="05 — LET'S CONNECT"
            title="Have something"
            accent="in mind?"
          >
            I'd love to hear about software development opportunities,
            interesting projects and opportunities to learn and collaborate.
          </SectionHeading>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-700/40 transition-colors hover:bg-violet-500"
          >
            Say hello
          </a>

          <ul className="mt-12 grid gap-x-10 border-t border-slate-500/20 lg:grid-cols-3">
            {contactLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group block py-5"
                >
                  <span className="block text-sm font-semibold text-violet-300 transition-colors group-hover:text-white">
                    {link.title} {link.external && "↗"}
                  </span>
                  <span className="mt-1 block text-sm leading-6 break-words text-slate-300">
                    {link.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </GlassCard>
      </Reveal>
    </section>
  );
}

export default Contact;
