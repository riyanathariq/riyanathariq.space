import Link from "next/link";

import {
  previewExperiences,
  previewProfile,
  previewServices,
} from "@/components/preview/shared-content";

export function DigitalLabView() {
  return (
    <div className="min-h-screen bg-[#050806] text-zinc-100">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <main className="relative mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.22em] text-emerald-400/90 uppercase">
          Lab status · online
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {previewProfile.name.split(" ").slice(-2).join(" ")}
          <span className="block text-2xl font-normal text-emerald-300/90 sm:text-3xl">
            Engineering Lab
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-400">{previewProfile.tagline}</p>

        <section className="mt-14">
          <h2 className="font-mono text-xs tracking-widest text-zinc-500 uppercase">Bench · Live instruments</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {previewServices.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-5 hover:border-emerald-400/50 hover:bg-emerald-500/10"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium group-hover:text-emerald-200">{s.name}</h3>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
                </div>
                <p className="mt-2 font-mono text-[11px] text-emerald-500/80">{s.subdomain}</p>
                <p className="mt-3 text-sm text-zinc-400">{s.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[1fr_18rem]">
          <div className="rounded-xl border border-white/10 bg-black/40 p-6">
            <h2 className="font-mono text-xs tracking-widest text-zinc-500 uppercase">Operator log</h2>
            <ul className="mt-5 space-y-6">
              {previewExperiences.map((job) => (
                <li key={job.id}>
                  <p className="font-mono text-xs text-emerald-500/80">{job.period}</p>
                  <h3 className="mt-1 text-base font-medium">
                    {job.role} @ {job.company}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{job.highlights[0]}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-xl border border-white/10 bg-black/40 p-5 font-mono text-xs text-zinc-400">
            <p className="text-zinc-500">identity.yml</p>
            <pre className="mt-3 whitespace-pre-wrap leading-relaxed text-emerald-200/80">
{`name: ${previewProfile.name}
role: ${previewProfile.role}
org: ${previewProfile.company}
loc: ${previewProfile.location}
focus: ${previewProfile.focus}
exp: ${previewProfile.yearsOfExperience}`}
            </pre>
            <a
              href={previewProfile.cvUrl}
              className="mt-4 inline-block text-emerald-400 hover:text-emerald-300"
            >
              ./cv.pdf
            </a>
          </aside>
        </section>

        <section className="mt-16 border-t border-emerald-500/20 pt-8">
          <h2 className="text-xl font-medium">Contact channel</h2>
          <p className="mt-2 font-mono text-sm text-emerald-300">{previewProfile.email}</p>
          <div className="mt-4 flex gap-4 text-sm">
            {previewProfile.socials
              .filter((s) => s.platform !== "email")
              .map((s) => (
                <Link key={s.platform} href={s.href} className="text-zinc-400 hover:text-white">
                  {s.label}
                </Link>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
}
