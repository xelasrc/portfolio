"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import Image from "next/image";
import projects from "@/data/projects";
import type { Project } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 md:px-14 py-24 border-t border-border">
      <Reveal>
        <p className="font-mono text-accent text-xs tracking-widest mb-2">// 03. Projects</p>
        <h2 className="font-syne font-bold text-bright text-3xl md:text-4xl tracking-tight mb-10">Things I&apos;ve built</h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p, i) => {
          const StatusIcon = p.statusIcon;
          return (
            <Reveal key={p.title} delay={i * 0.15} className="h-full">
              <Link href={`/projects/${p.slug}`} className="block h-full">
                <motion.div
                  className="relative bg-surface border border-border flex flex-col h-full overflow-hidden cursor-pointer"
                  whileHover={{ y: -6, borderColor: "rgba(234,90,15,0.35)" }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-px bg-accent z-10"
                    initial={{ scaleX: 0, transformOrigin: "left" }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                  <ProjectThumbnail project={p} />
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <div className="flex items-center gap-1.5">
                      <StatusIcon size={12} className="text-accent" />
                      <p className="font-mono text-accent text-xs tracking-widest">{p.status}</p>
                    </div>
                    <h3 className="font-syne font-bold text-bright text-lg">{p.title}</h3>
                    <p className="text-muted text-sm leading-relaxed flex-1">{p.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((tag) => (
                        <span key={tag} className="px-2 py-1 border border-border text-accent font-mono text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-muted text-sm">View project →</p>
                  </div>
                </motion.div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function ProjectThumbnail({ project }: { project: Project }) {
  const shots = project.screenshots ?? [];

  if (shots.length === 0) {
    return (
      <div className="relative aspect-[16/9] border-b border-border bg-bg2 flex items-center justify-center overflow-hidden">
        <p className="font-syne font-extrabold text-border text-5xl tracking-tight select-none">{project.title}</p>
      </div>
    );
  }

  // Phone screenshots: show three side by side rather than cropping one
  if (project.portraitScreenshots) {
    return (
      <div className="relative aspect-[16/9] border-b border-border bg-bg2 flex items-start justify-center gap-3 px-6 pt-5 overflow-hidden">
        {shots.slice(0, 3).map((s) => (
          <div key={s.src} className="relative w-1/4 aspect-[1179/2556] shrink-0 border border-border overflow-hidden">
            <Image src={s.src} alt={s.caption} fill sizes="(min-width: 768px) 140px, 25vw" className="object-cover object-top" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] border-b border-border overflow-hidden">
      <Image src={shots[0].src} alt={shots[0].caption} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-top" />
    </div>
  );
}
