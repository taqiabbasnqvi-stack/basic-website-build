import Link from "next/link";
import { Compass, Gauge, PenTool, type LucideIcon } from "lucide-react";

const services: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Compass,
    title: "Strategy",
    description: "We start with your audience and goals so every page has a clear job: turning visitors into inquiries.",
  },
  {
    icon: PenTool,
    title: "Design",
    description: "Clean, mobile-first interfaces that feel considered rather than templated. You see it before you pay.",
  },
  {
    icon: Gauge,
    title: "Development",
    description: "Fast-loading, maintainable sites built on modern tooling, live in 7-10 days.",
  },
];

export function HomeServices() {
  return (
    <section id="process" className="mx-auto max-w-5xl px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-widest text-cyan-400">Process</p>
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Three things, done carefully
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-pretty text-white/60">
        From first idea to live site, a simple process with no tech headaches.
      </p>
      <div className="mt-12 grid gap-5 text-left md:grid-cols-3">
        {services.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-cyan-400/40"
          >
            <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-400/10 via-violet-500/10 to-blue-500/10 p-8 backdrop-blur-md sm:flex-row sm:items-center sm:p-10">
        <div className="max-w-lg">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white">Have something in mind?</h2>
          <p className="mt-2 leading-relaxed text-white/60">
            Tell us what you are building and we will send you a free preview.
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-full bg-white px-8 py-3 font-semibold text-black transition-colors hover:bg-[#3b30bc] hover:text-white"
        >
          Get A Free Preview
        </Link>
      </div>
    </section>
  );
}
