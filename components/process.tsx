import { ArrowDown } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  ["Discovery", "We clarify the opportunity, users, constraints, and what success needs to look like."],
  ["Design", "We turn strategy into a clear experience and a distinctive visual system."],
  ["Development", "We build a fast, maintainable product with scale designed in from day one."],
  ["Testing", "We pressure-test the experience, performance, security, and edge cases."],
  ["Launch", "We deploy with a measured rollout and every production detail covered."],
  ["Support", "We stay close, learn from real usage, and keep improving what we built."],
];

export function Process() {
  return (
    <section id="process" className="section-shell">
      <SectionHeading eyebrow="How we work" title="A clear path from idea to impact." body="No black boxes. No disappearing acts. Just a focused, collaborative process designed to keep momentum high." />
      <div className="relative mt-16 lg:ml-auto lg:w-[78%]">
        <div className="absolute bottom-0 left-[21px] top-0 w-px bg-gradient-to-b from-lime via-violet to-transparent sm:left-[27px]" />
        {steps.map(([title, body], i) => <Reveal key={title} className="relative grid grid-cols-[44px_1fr] gap-5 pb-12 sm:grid-cols-[56px_1fr] sm:gap-8 lg:pb-16"><span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink text-xs font-bold text-white sm:h-14 sm:w-14">0{i + 1}</span><div className="border-b border-white/[.08] pb-10 sm:flex sm:items-start sm:justify-between sm:gap-8"><h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h3><p className="mt-3 max-w-md text-sm leading-6 text-white/45 sm:mt-0 sm:text-base sm:leading-7">{body}</p></div></Reveal>)}
        <ArrowDown className="ml-[12px] text-lime sm:ml-[18px]" />
      </div>
    </section>
  );
}
