import Link from "next/link";

import {
  FLOW,
  PRINCIPLES,
  previewExperiences,
  previewProfile,
  previewServices,
} from "@/components/preview/shared-content";

export function SystemsEditorialView() {
  return (
    <div className="min-h-screen bg-[#07090b] text-zinc-100">
      <main className="mx-auto max-w-5xl px-5 pb-24 pt-10 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.2em] text-sky-300/80 uppercase">
          Systems Editorial · Preview
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {previewProfile.name}
        </h1>
        <p className="mt-3 text-lg text-sky-100/80 sm:text-xl">
          {previewProfile.role} · {previewProfile.company}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          I build backend systems for products that move money and identity — then ship tools so
          others can move faster.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
          >
            Selected work
          </a>
          <a
            href={previewProfile.cvUrl}
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-zinc-200 hover:border-white/40"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-zinc-200 hover:border-white/40"
          >
            Contact
          </a>
        </div>

        <div className="mt-14 overflow-x-auto rounded-2xl border border-white/10 bg-[#0c1014] p-5">
          <p className="mb-4 font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
            How I think about a request path
          </p>
          <div className="flex min-w-[36rem] items-center gap-2">
            {FLOW.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 font-mono text-xs text-sky-200">
                  {step}
                </span>
                {i < FLOW.length - 1 ? <span className="text-zinc-600">→</span> : null}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Abstract thinking diagram — not a claim about a specific company architecture.
          </p>
        </div>

        <section id="work" className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
          <p className="mt-2 text-sm text-zinc-500">Live products on their own subdomains.</p>
          <ul className="mt-8 space-y-4">
            {previewServices.map((s) => (
              <li
                key={s.id}
                className="rounded-2xl border border-white/10 bg-[#0c1014] p-6 transition hover:border-sky-500/30"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-medium text-white">{s.name}</h3>
                  <span className="font-mono text-xs text-emerald-400">{s.status}</span>
                </div>
                <p className="mt-1 font-mono text-xs text-zinc-500">{s.subdomain}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{s.description}</p>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm text-sky-300 hover:text-sky-200"
                >
                  {s.cta} →
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">How I think</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="border-t border-white/15 pt-4">
                <h3 className="font-medium text-zinc-100">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
          <ol className="mt-8 space-y-8">
            {previewExperiences.map((job) => (
              <li key={job.id} className="grid gap-2 border-l border-sky-500/40 pl-5 sm:grid-cols-[12rem_1fr]">
                <div>
                  <p className="font-mono text-xs text-zinc-500">{job.period}</p>
                  <p className="mt-1 text-sm text-zinc-300">{job.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-medium">
                    {job.role} · {job.company}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                    {job.highlights.slice(0, 4).map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="mt-20 border-t border-white/10 pt-10">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-3 max-w-xl text-zinc-400">
            Open to collaboration on backend systems, fintech platforms, and distributed services.
          </p>
          <p className="mt-4 font-mono text-sm text-sky-200">{previewProfile.email}</p>
          <p className="mt-1 text-sm text-zinc-500">{previewProfile.location}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            {previewProfile.socials
              .filter((s) => s.platform !== "email")
              .map((s) => (
                <Link
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 underline-offset-4 hover:underline"
                >
                  {s.label}
                </Link>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
}
