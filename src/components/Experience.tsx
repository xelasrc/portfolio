import Reveal from "@/components/Reveal";
import { Calendar, MapPin } from "lucide-react";

const roles = [
  {
    title: "HQ Senior Support Officer",
    note: "Promoted from HQ Support Officer",
    company: "Electoral Commission",
    location: "New Plymouth, New Zealand",
    dates: "Aug 2026 — Dec 2026",
    bullets: [
      "Prepared and set up materials for every voting place across New Plymouth.",
      "Provided tech support for HQ and led struggling voting places through reconciliation and mobile device issues.",
      "Processed votes after election day, contributed to the official count, and helped close down the operation.",
    ],
  },
  {
    title: "Data Science & Analytics Intern",
    company: "Methanex NZ",
    location: "New Plymouth, New Zealand",
    dates: "Nov 2025 — Feb 2026",
    bullets: [
      "Designed and built a pilot AI-driven Risk-Based Inspection (RBI) system to evaluate and prioritise industrial assets across multiple production sites.",
      "Determined system architecture and selected relevant asset data to implement benchmarking asset sister comparisons.",
      "Developed data processing pipelines to clean and structure large asset datasets for modelling and analysis.",
      "Built an internal AI chatbot using Azure OpenAI API for plain-English querying of RBI insights, refined with engineers and presented to senior staff.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 md:px-14 py-24 border-t border-border">
      <Reveal>
        <p className="font-mono text-accent text-xs tracking-widest mb-2">// 02. Experience</p>
        <h2 className="font-syne font-bold text-bright text-3xl md:text-4xl tracking-tight mb-10">Where I&apos;ve worked</h2>
      </Reveal>
      <div className="max-w-2xl flex flex-col gap-14">
        {roles.map((role) => (
          <div key={role.company}>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-2 text-accent font-mono text-xs tracking-widest mb-1">
                <Calendar size={12} />
                {role.dates}
              </div>
              <h3 className="font-syne font-bold text-bright text-xl mb-1">{role.title}</h3>
              <div className="flex items-center gap-2 text-muted text-sm mb-1">
                <MapPin size={12} />
                {role.company} · {role.location}
              </div>
              {role.note && <p className="text-muted text-xs italic mb-5">{role.note}</p>}
              {!role.note && <div className="mb-4" />}
            </Reveal>
            <ul className="flex flex-col gap-3">
              {role.bullets.map((point, i) => (
                <Reveal key={i} delay={0.2 + i * 0.1}>
                  <li className="text-muted text-sm leading-relaxed pl-4 border-l border-border">{point}</li>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
