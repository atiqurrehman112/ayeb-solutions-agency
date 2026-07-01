import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getProject, projects } from "@/lib/projects";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Layers3, Sparkles } from "lucide-react";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} — Ayeb Solutions`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <main className="overflow-hidden">
      <Navbar />
      <section id="top" className="relative border-b border-white/[.07] px-5 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className={`absolute right-[8%] top-[15%] h-80 w-80 rounded-full bg-gradient-to-br ${project.color} opacity-20 blur-[120px]`} />
        <div className="relative mx-auto max-w-7xl">
          <Link href="/#work" className="group inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white"><ArrowLeft size={16} className="transition group-hover:-translate-x-1" /> Back to selected work</Link>
          <div className="mt-14 grid items-end gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <span className="inline-flex rounded-full border border-lime/20 bg-lime/[.06] px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-lime">{project.category}</span>
              <h1 className="mt-7 max-w-4xl text-balance text-6xl font-semibold leading-[.93] tracking-[-.06em] text-white sm:text-7xl lg:text-8xl">{project.name}</h1>
            </div>
            <div>
              <p className="text-base leading-8 text-white/55 sm:text-lg">{project.shortDescription}</p>
              <Link href="/#contact" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 text-sm font-bold text-black transition hover:shadow-glow">Build Similar Project <ArrowUpRight size={17} className="transition group-hover:rotate-45" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/10 bg-white/[.035] p-7 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[.2em] text-white/30">The problem</span>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-.04em] text-white">What needed to change</h2>
            <p className="mt-5 text-base leading-8 text-white/50">{project.problem}</p>
          </article>
          <article className="relative overflow-hidden rounded-[2rem] border border-lime/15 bg-lime/[.055] p-7 sm:p-10">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-lime/10 blur-3xl" />
            <span className="relative text-xs font-bold uppercase tracking-[.2em] text-lime">The solution</span>
            <h2 className="relative mt-5 text-3xl font-semibold tracking-[-.04em] text-white">A smarter product system</h2>
            <p className="relative mt-5 text-base leading-8 text-white/55">{project.solution}</p>
          </article>
        </div>
      </section>

      <section className="section-shell pt-0">
        <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.22em] text-lime"><span className="h-px w-8 bg-lime" /> Inside the build</div>
            <h2 className="text-4xl font-semibold leading-[1.04] tracking-[-.045em] text-white sm:text-5xl">Features designed around real work.</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-white/45">Every capability supports a clear user need and a measurable business outcome.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.features.map((feature, index) => (
              <div key={feature} className="flex min-h-32 items-start justify-between rounded-2xl border border-white/[.08] bg-white/[.03] p-5 transition hover:border-lime/20 hover:bg-white/[.05]">
                <div><Check size={18} className="mb-7 text-lime" /><h3 className="font-medium text-white/85">{feature}</h3></div><span className="text-[10px] text-white/20">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[.07] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3"><Layers3 className="text-lime" size={22} /><h2 className="text-2xl font-semibold tracking-tight text-white">Technology stack</h2></div>
          <div className="mt-8 flex flex-wrap gap-3">{project.techStack.map((technology) => <span key={technology} className="rounded-full border border-white/10 bg-white/[.035] px-5 py-3 text-sm text-white/65">{technology}</span>)}</div>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8">
        <div className="relative mx-auto overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#111116] px-6 py-24 text-center sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(200,255,77,.2),transparent_45%)]" />
          <div className="relative mx-auto max-w-3xl">
            <Sparkles className="mx-auto text-lime" size={28} />
            <h2 className="mt-7 text-balance text-5xl font-semibold leading-[1] tracking-[-.05em] text-white sm:text-6xl">Have a similar idea in mind?</h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/45">Let&apos;s shape it into a fast, scalable product your customers will love to use.</p>
            <Link href="/#contact" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 text-sm font-bold text-black transition hover:shadow-glow">Build Similar Project <ArrowUpRight size={18} className="transition group-hover:rotate-45" /></Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
