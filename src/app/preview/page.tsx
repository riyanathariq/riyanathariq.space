import Link from "next/link";
import type { Metadata } from "next";

import { SPACE_PREVIEW_OPTIONS } from "@/components/preview/options";

export const metadata: Metadata = {
  title: "Design previews",
  robots: { index: false, follow: false },
};

export default function PreviewHubPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">Local only · not indexed</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Choose a direction for riyanathariq.space
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
        Empat opsi visual dengan konten nyata dari profilmu. Bandingkan, bilang mana yang menang
        (atau mix). Production homepage belum diganti.
      </p>

      <ul className="mt-10 space-y-4">
        {SPACE_PREVIEW_OPTIONS.map((opt) => (
          <li key={opt.id}>
            <Link
              href={opt.href}
              className="block rounded-2xl border border-white/10 bg-zinc-950 p-5 transition hover:border-emerald-500/40 hover:bg-zinc-900"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-medium text-white">{opt.name}</h2>
                {opt.recommended ? (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] text-emerald-300">
                    Recommended
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-sm text-zinc-500">{opt.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{opt.description}</p>
              <p className="mt-4 text-sm text-emerald-400">Open preview →</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
