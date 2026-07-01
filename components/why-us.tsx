import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const points = ["Business-focused development", "Clean, modern UI", "Scalable architecture", "Fast, reliable delivery", "Long-term support"];

export function WhyUs() {
  return (
    <section id="why-us" className="section-shell pt-0">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f0f14] p-7 sm:p-10 lg:grid lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div className="absolute -right-28 -top-40 h-96 w-96 rounded-full bg-violet/25 blur-[120px]" />
        <div className="absolute -bottom-52 left-1/3 h-96 w-96 rounded-full bg-lime/10 blur-[130px]" />
        <div className="relative">
          <SectionHeading eyebrow="Why Ayeb" title="Built like a partner, not a vendor." body="Great software is only valuable when it moves the business forward. Every choice we make connects back to your goals." />
          <a href="#contact" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">Tell us what you&apos;re building <ArrowUpRight size={16} className="text-lime transition group-hover:rotate-45" /></a>
        </div>
        <div className="relative mt-12 space-y-3 lg:mt-0">
          {points.map((point, i) => <Reveal key={point} delay={i * .07} className="flex items-center justify-between rounded-2xl border border-white/[.08] bg-white/[.035] p-4 sm:p-5"><div className="flex items-center gap-4"><span className="grid h-9 w-9 place-items-center rounded-full border border-lime/20 bg-lime/10 text-lime"><Check size={16} /></span><span className="text-sm font-medium text-white/80 sm:text-base">{point}</span></div><span className="text-xs text-white/20">0{i + 1}</span></Reveal>)}
        </div>
      </div>
    </section>
  );
}
