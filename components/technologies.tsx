import { BrainCircuit } from "lucide-react";
import { SiDocker, SiExpress, SiFirebase, SiMongodb, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiStripe, SiTailwindcss } from "react-icons/si";
import { SectionHeading } from "./section-heading";

const technologies = [
  [SiReact, "React"], [SiNextdotjs, "Next.js"], [SiNodedotjs, "Node.js"], [SiExpress, "Express"], [SiMongodb, "MongoDB"], [SiPostgresql, "PostgreSQL"], [SiFirebase, "Firebase"], [SiPython, "Python"], [SiTailwindcss, "Tailwind"], [SiDocker, "Docker"], [SiStripe, "Stripe"], [BrainCircuit, "OpenAI API"],
] as const;

export function Technologies() {
  const loop = [...technologies, ...technologies];
  return (
    <section className="border-y border-white/[.07] py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading eyebrow="Technology stack" title="Modern tools. Production-grade outcomes." align="center" /></div>
      <div className="marquee-mask mt-14 overflow-hidden">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">{loop.map(([Icon, name], i) => <div key={`${name}-${i}`} className="mx-2 flex min-w-44 items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[.035] px-6 py-4 text-sm font-medium text-white/60"><Icon size={20} className="text-white/85" />{name}</div>)}</div>
      </div>
      <div className="marquee-mask mt-4 overflow-hidden opacity-55">
        <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">{[...loop].reverse().map(([Icon, name], i) => <div key={`${name}-reverse-${i}`} className="mx-2 flex min-w-44 items-center justify-center gap-3 rounded-full border border-white/[.08] px-6 py-3 text-xs text-white/45"><Icon size={17} />{name}</div>)}</div>
      </div>
    </section>
  );
}
