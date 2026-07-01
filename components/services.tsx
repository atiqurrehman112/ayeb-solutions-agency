import { Bot, Braces, Code2, Database, LayoutDashboard, Palette, PlugZap, Wrench } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const services = [
  { icon: Code2, title: "Web Development", body: "Fast, polished websites built to turn attention into action." },
  { icon: Braces, title: "SaaS Development", body: "Robust platforms engineered for users, teams, and scale." },
  { icon: Bot, title: "AI Automation", body: "Intelligent workflows that cut busywork and unlock growth." },
  { icon: Palette, title: "UI/UX Design", body: "Interfaces that feel intuitive, distinctive, and effortless." },
  { icon: LayoutDashboard, title: "Admin Dashboards", body: "Clear operational command centers for complex data." },
  { icon: PlugZap, title: "API Integration", body: "Reliable connections across your entire technology stack." },
  { icon: Database, title: "CRM Systems", body: "Custom pipelines that keep every opportunity moving." },
  { icon: Wrench, title: "Maintenance & Support", body: "Proactive care that keeps your product at its best." },
];

export function Services() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading eyebrow="What we build" title="One team. Every layer of your digital product." body="From the first strategic decision to the final production deploy, we bring design, engineering, and automation under one roof." />
      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => <Reveal key={service.title} delay={(i % 4) * .06} className="group glass-card min-h-64 p-6"><service.icon size={24} strokeWidth={1.5} className="text-lime transition duration-500 group-hover:scale-110 group-hover:rotate-3" /><div className="mt-16"><span className="mb-4 block text-[10px] font-bold tracking-[.18em] text-white/25">0{i + 1}</span><h3 className="text-xl font-semibold tracking-tight text-white">{service.title}</h3><p className="mt-3 text-sm leading-6 text-white/45">{service.body}</p></div></Reveal>)}
      </div>
    </section>
  );
}
