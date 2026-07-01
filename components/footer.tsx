import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between"><div><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-lime font-black text-black">A</span><span className="text-xl font-semibold text-white">Ayeb Solutions</span></div><p className="mt-5 text-sm text-white/40">Web Development <span className="text-lime">•</span> SaaS Software <span className="text-lime">•</span> AI Automation</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/55"><a href="/#services" className="hover:text-white">Services</a><a href="/#process" className="hover:text-white">Process</a><a href="/#work" className="hover:text-white">Work</a><a href="mailto:ayebsolutions@gmail.com" className="flex items-center gap-1 hover:text-white">Contact <ArrowUpRight size={13} /></a></div></div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-white/25 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Ayeb Solutions. All rights reserved.</span><span>Designed for ambitious ideas.</span></div>
      </div>
    </footer>
  );
}
