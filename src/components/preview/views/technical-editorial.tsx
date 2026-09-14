import Link from "next/link";

import {
  PRINCIPLES,
  previewExperiences,
  previewProfile,
  previewServices,
} from "@/components/preview/shared-content";

export function TechnicalEditorialView() {
  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#1a1814]">
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-12 sm:px-6">
        <p className="text-xs tracking-[0.18em] text-[#8a7f6e] uppercase">Technical Editorial · Preview</p>
        <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          {previewProfile.name}
        </h1>
        <p className="mt-4 text-lg text-[#5c5346]">
          {previewProfile.role} at {previewProfile.company}. Based in {previewProfile.location}.
        </p>
        <p className="mt-8 text-base leading-8 text-[#3d382f]">{previewProfile.summary}</p>

        <hr className="my-12 border-[#d9d0c0]" />

        <h2 className="font-serif text-3xl">Work</h2>
        <ul className="mt-8 space-y-10">
          {previewServices.map((s) => (
            <li key={s.id}>
              <h3 className="text-xl font-medium">{s.name}</h3>
              <p className="mt-1 text-sm text-[#8a7f6e]">{s.subdomain}</p>
              <p className="mt-3 leading-7 text-[#3d382f]">{s.description}</p>
              <a href={s.url} className="mt-3 inline-block text-sm underline underline-offset-4">
                {s.cta}
              </a>
            </li>
          ))}
        </ul>

        <hr className="my-12 border-[#d9d0c0]" />

        <h2 className="font-serif text-3xl">Principles</h2>
        <ol className="mt-8 space-y-6">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="grid grid-cols-[2rem_1fr] gap-3">
              <span className="font-mono text-sm text-[#8a7f6e]">0{i + 1}</span>
              <div>
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 leading-7 text-[#5c5346]">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <hr className="my-12 border-[#d9d0c0]" />

        <h2 className="font-serif text-3xl">Experience</h2>
        <ul className="mt-8 space-y-8">
          {previewExperiences.map((job) => (
            <li key={job.id}>
              <p className="text-sm text-[#8a7f6e]">
                {job.period} · {job.location}
              </p>
              <h3 className="mt-1 text-lg font-medium">
                {job.role}, {job.company}
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-7 text-[#3d382f]">
                {job.highlights.slice(0, 3).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <hr className="my-12 border-[#d9d0c0]" />

        <h2 className="font-serif text-3xl">Contact</h2>
        <p className="mt-4">{previewProfile.email}</p>
        <div className="mt-4 flex gap-5 text-sm">
          <a href={previewProfile.cvUrl} className="underline underline-offset-4">
            CV
          </a>
          {previewProfile.socials
            .filter((s) => s.platform !== "email")
            .map((s) => (
              <Link key={s.platform} href={s.href} className="underline underline-offset-4">
                {s.label}
              </Link>
            ))}
        </div>
      </main>
    </div>
  );
}
