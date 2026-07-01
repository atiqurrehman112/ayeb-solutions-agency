"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section id="closing-cta" className="px-5 pb-8 sm:px-8">
      <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111116] px-6 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(200,255,77,.23),transparent_42%)]" />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} className="absolute h-[520px] w-[520px] rounded-full border border-dashed border-white/10" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute h-[360px] w-[360px] rounded-full border border-white/[.07]" />
        <div className="relative max-w-4xl">
          <motion.div initial={{ opacity: 0, scale: .8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="mx-auto mb-7 grid h-14 w-14 place-items-center rounded-full bg-lime text-black shadow-glow"><Sparkles size={22} /></motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-balance text-5xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-6xl lg:text-8xl">Ready to build your next digital product?</motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: .12 }} className="mx-auto mt-7 max-w-xl text-base leading-7 text-white/50">Bring us the idea, the bottleneck, or the boldest version of what comes next. We&apos;ll help you make it real.</motion.p>
          <motion.a initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .2 }} href="#contact" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 text-sm font-bold text-black transition hover:shadow-glow">Start a Project <ArrowUpRight size={18} className="transition group-hover:rotate-45" /></motion.a>
        </div>
      </div>
    </section>
  );
}
