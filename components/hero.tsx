"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bot, Check, Sparkles, Zap } from "lucide-react";
import type { MouseEvent } from "react";

export function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section id="top" className="relative min-h-screen border-b border-white/[.07] pt-32 sm:pt-36 lg:flex lg:items-center lg:pt-24">
      <div className="hero-grid absolute inset-0 opacity-45" />
      <div className="absolute left-[6%] top-[18%] h-72 w-72 rounded-full bg-violet/20 blur-[110px]" />
      <div className="absolute bottom-[8%] right-[6%] h-80 w-80 rounded-full bg-lime/10 blur-[120px]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-28">
        <div>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="mb-8 inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[.06] px-4 py-2 text-xs font-semibold text-lime">
            <Sparkles size={14} /> Digital products engineered for growth
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .08 }} className="max-w-4xl text-balance text-[clamp(3.25rem,7vw,6.75rem)] font-semibold leading-[.93] tracking-[-0.065em] text-white">
            We Build Websites, SaaS Platforms <span className="gradient-text">&amp; AI Automation Systems</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .18 }} className="mt-7 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">
            We help ambitious businesses launch scalable digital products that look exceptional, work flawlessly, and create measurable growth.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .26 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="group flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-4 text-sm font-bold text-black transition hover:shadow-glow">Start a Project <ArrowUpRight size={18} className="transition group-hover:rotate-45" /></a>
            <a href="#services" className="group flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[.04] px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">View Services <ArrowRight size={17} className="transition group-hover:translate-x-1" /></a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/45">
            {["Strategy to launch", "Scalable by default", "Long-term partnership"].map((item) => <span key={item} className="flex items-center gap-2"><Check size={14} className="text-lime" />{item}</span>)}
          </motion.div>
        </div>
        <div className="relative mx-auto w-full max-w-[570px]" onMouseMove={handleMove}>
          <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }} initial={{ opacity: 0, scale: .92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .2 }} className="relative rounded-[2rem] border border-white/15 bg-[#111116]/85 p-3 shadow-2xl shadow-black backdrop-blur-xl">
            <div className="absolute -inset-1 -z-10 rounded-[2.2rem] bg-gradient-to-br from-violet/40 via-transparent to-lime/30 blur-xl" />
            <div className="overflow-hidden rounded-[1.45rem] border border-white/[.08] bg-[#0b0b0e]">
              <div className="flex items-center justify-between border-b border-white/[.07] px-5 py-4">
                <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff605c]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd44]" /><i className="h-2.5 w-2.5 rounded-full bg-[#00ca4e]" /></div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/35">ayeb intelligence</span>
              </div>
              <div className="grid gap-3 p-4 sm:grid-cols-[.38fr_.62fr] sm:p-5">
                <div className="hidden space-y-2 sm:block">
                  {["Overview", "Automations", "Analytics", "Clients"].map((item, i) => <div key={item} className={`rounded-lg px-3 py-2.5 text-[10px] ${i === 0 ? "bg-white/10 text-white" : "text-white/30"}`}>{item}</div>)}
                </div>
                <div className="space-y-3">
                  <div className="flex items-end justify-between rounded-2xl border border-white/[.08] bg-white/[.035] p-4">
                    <div><span className="text-[10px] text-white/40">Revenue impact</span><div className="mt-1 text-2xl font-semibold text-white">+184%</div></div>
                    <div className="flex h-12 items-end gap-1">{[35,55,43,70,58,88].map((h, i) => <motion.i key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: .8 + i * .06 }} className="w-2 rounded-sm bg-gradient-to-t from-violet to-lime" />)}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/[.08] bg-violet/10 p-4"><Zap className="mb-6 text-violet" size={18} /><b className="block text-lg text-white">42h</b><span className="text-[9px] text-white/40">Saved weekly</span></div>
                    <div className="rounded-2xl border border-white/[.08] bg-lime/[.06] p-4"><Bot className="mb-6 text-lime" size={18} /><b className="block text-lg text-white">98.4%</b><span className="text-[9px] text-white/40">AI resolution</span></div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-lime/20 bg-lime/[.05] p-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-lime text-black"><Check size={15} /></span><div><b className="block text-[11px] text-white">Automation completed</b><span className="text-[9px] text-white/35">12 new leads qualified</span></div></div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -right-3 -top-7 rounded-2xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-xl sm:-right-8"><span className="text-[10px] text-white/35">Systems online</span><b className="mt-1 flex items-center gap-2 text-xs text-white"><i className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_#c8ff4d]" /> All operational</b></motion.div>
        </div>
      </div>
    </section>
  );
}
