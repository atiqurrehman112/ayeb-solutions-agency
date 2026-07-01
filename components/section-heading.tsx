import { Reveal } from "./reveal";

export function SectionHeading({ eyebrow, title, body, align = "left" }: { eyebrow: string; title: string; body?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-lime">
        <span className="h-px w-8 bg-lime" /> {eyebrow}
      </div>
      <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">{title}</h2>
      {body && <p className="mt-6 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">{body}</p>}
    </Reveal>
  );
}
