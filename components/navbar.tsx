"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["Services", "#services"],
  ["Why us", "#why-us"],
  ["Process", "#process"],
  ["Work", "#work"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const isHome = usePathname() === "/";
  const sectionHref = (hash: string) => isHome ? hash : `/${hash}`;
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/55 px-5 py-3 backdrop-blur-xl sm:px-6">
        <a href={sectionHref("#top")} className="flex items-center gap-3" aria-label="Ayeb Solutions home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-sm font-black text-black">A</span>
          <span className="text-sm font-semibold tracking-tight text-white sm:text-base">Ayeb Solutions</span>
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => <a key={href} href={sectionHref(href)} className="text-sm text-white/60 transition hover:text-white">{label}</a>)}
        </div>
        <a href={sectionHref("#contact")} className="group hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-lime md:flex">
          Start a project <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
        </a>
        <button className="text-white md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/10 bg-[#0c0c10]/95 p-5 backdrop-blur-xl md:hidden">
            {links.map(([label, href]) => <a key={href} href={sectionHref(href)} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-white/75">{label}</a>)}
            <a href={sectionHref("#contact")} onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 font-semibold text-black">Start a project <ArrowUpRight size={17} /></a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
