"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Bot, Boxes, MailCheck, MessageSquareText, Receipt } from "lucide-react";
import { projects } from "@/lib/projects";
import { SectionHeading } from "./section-heading";

const icons = { receipt: Receipt, bot: Bot, boxes: Boxes, mail: MailCheck, chat: MessageSquareText };

export function Projects() {
  return (
    <section id="work" className="section-shell pt-0">
      <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Selected work" title="Products made to perform." body="A glimpse at the kinds of ambitious digital experiences our team can bring to life." /><a href="#contact" className="flex shrink-0 items-center gap-2 text-sm font-semibold text-lime">Build yours <ArrowUpRight size={17} /></a></div>
      <div className="mt-14 grid gap-4 lg:grid-cols-2">
        {projects.map((project, i) => {
          const Icon = icons[project.icon];
          return <motion.article key={project.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: .6, delay: (i % 2) * .08 }} whileHover={{ y: -7 }} className={`group relative min-h-[360px] cursor-pointer overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${project.color} shadow-black/30 transition-shadow duration-500 hover:shadow-2xl hover:shadow-violet/20 ${i === 4 ? "lg:col-span-2" : ""}`}>
            <Link href={`/work/${project.slug}`} className="block h-full p-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:p-9" aria-label={`View ${project.name} project`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,.24),transparent_35%)]" />
              <div className="project-grid absolute inset-0 opacity-30" />
              <div className="relative flex h-full min-h-[300px] flex-col justify-between">
                <div className="flex items-start justify-between"><span className="rounded-full border border-black/15 bg-black/10 px-4 py-2 text-xs font-semibold text-black/65 backdrop-blur">{project.category}</span><span className="grid h-11 w-11 place-items-center rounded-full bg-black text-white transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-45"><ArrowUpRight size={18} /></span></div>
                <div className="flex items-end justify-between gap-6"><div><Icon size={36} className="mb-5 text-black/70" /><h3 className="max-w-sm text-3xl font-semibold tracking-[-.04em] text-black sm:text-4xl">{project.name}</h3></div><div className="hidden text-right sm:block"><b className="block text-3xl text-black">{project.metric}</b><span className="text-xs text-black/55">{project.metricLabel}</span></div></div>
              </div>
            </Link>
          </motion.article>;
        })}
      </div>
    </section>
  );
}
