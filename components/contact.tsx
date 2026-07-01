"use client";

import { Clock3, Mail, Send, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const services = ["Web Development", "SaaS Software", "AI Automation", "UI/UX Design", "Admin Dashboard", "CRM System", "API Integration", "Custom Software"];
const budgets = ["Under $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000 – $25,000", "$25,000+"];

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project request from ${data.get("fullName")}`);
    const body = encodeURIComponent([
      `Full Name: ${data.get("fullName")}`,
      `Email: ${data.get("email")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Service Needed: ${data.get("service")}`,
      `Budget Range: ${data.get("budget")}`,
      "",
      "Project Description:",
      data.get("description"),
    ].join("\n"));

    window.location.href = `mailto:ayebsolutions@gmail.com?subject=${subject}&body=${body}`;
    window.setTimeout(() => setSubmitting(false), 1000);
  }

  const inputClass = "mt-2 w-full rounded-2xl border border-white/10 bg-white/[.035] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-lime/45 focus:bg-white/[.055] focus:ring-4 focus:ring-lime/[.06]";

  return (
    <section id="contact" className="section-shell scroll-mt-24 pt-0">
      <SectionHeading
        eyebrow="Start a project"
        title="Start your project with Ayeb Solutions"
        body="Tell us what you want to build — website, SaaS, AI automation, dashboard, CRM, or custom software."
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-[1.45fr_.55fr]">
        <Reveal className="rounded-[2rem] border border-white/10 bg-[#101014] p-6 sm:p-9">
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-white/70">Full Name<input required name="fullName" autoComplete="name" placeholder="Your full name" className={inputClass} /></label>
            <label className="text-sm font-medium text-white/70">Email<input required type="email" name="email" autoComplete="email" placeholder="you@company.com" className={inputClass} /></label>
            <label className="text-sm font-medium text-white/70 sm:col-span-2">Company / Business Name<input name="company" autoComplete="organization" placeholder="Your company or brand" className={inputClass} /></label>
            <label className="text-sm font-medium text-white/70">Service Needed<select required name="service" defaultValue="" className={inputClass}><option value="" disabled>Select a service</option>{services.map((service) => <option key={service} value={service}>{service}</option>)}</select></label>
            <label className="text-sm font-medium text-white/70">Budget Range<select required name="budget" defaultValue="" className={inputClass}><option value="" disabled>Select a budget</option>{budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}</select></label>
            <label className="text-sm font-medium text-white/70 sm:col-span-2">Project Description<textarea required name="description" rows={6} placeholder="Tell us about the product, your goals, and any timeline you have in mind..." className={`${inputClass} resize-y`} /></label>
            <div className="sm:col-span-2">
              <button disabled={submitting} type="submit" className="group flex w-full items-center justify-center gap-2 rounded-full bg-lime px-7 py-4 text-sm font-bold text-black transition hover:shadow-glow disabled:cursor-wait disabled:opacity-70 sm:w-auto">
                {submitting ? "Opening your email…" : "Send Project Request"}<Send size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
              <p className="mt-3 text-xs leading-5 text-white/30">Submitting opens your email app with the project details ready to send.</p>
            </div>
          </form>
        </Reveal>
        <Reveal delay={.1} className="relative overflow-hidden rounded-[2rem] border border-lime/15 bg-lime/[.055] p-7 sm:p-9">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime/10 blur-3xl" />
          <Sparkles className="relative text-lime" size={25} />
          <h3 className="relative mt-8 text-2xl font-semibold tracking-tight text-white">Let&apos;s make it real.</h3>
          <p className="relative mt-3 text-sm leading-6 text-white/45">Share the vision. We&apos;ll help shape the smartest path from idea to launch.</p>
          <div className="relative mt-10 space-y-7">
            <div className="flex gap-3"><Mail className="mt-0.5 shrink-0 text-lime" size={18} /><div><span className="block text-xs uppercase tracking-[.16em] text-white/30">Email</span><a href="mailto:ayebsolutions@gmail.com" className="mt-1 block break-all text-sm font-medium text-white hover:text-lime">ayebsolutions@gmail.com</a></div></div>
            <div className="flex gap-3"><Sparkles className="mt-0.5 shrink-0 text-lime" size={18} /><div><span className="block text-xs uppercase tracking-[.16em] text-white/30">Services</span><p className="mt-1 text-sm leading-6 text-white/70">Web Development<br />SaaS Software<br />AI Automation</p></div></div>
            <div className="flex gap-3"><Clock3 className="mt-0.5 shrink-0 text-lime" size={18} /><div><span className="block text-xs uppercase tracking-[.16em] text-white/30">Response time</span><p className="mt-1 text-sm font-medium text-white">Within 24 hours</p></div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
