"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SPACE_PREVIEW_OPTIONS } from "@/components/preview/options";
import { cn } from "@/lib/utils";

export function PreviewBar() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2.5 text-xs">
        <Link href="/preview" className="mr-2 font-medium text-emerald-400 hover:text-emerald-300">
          ← Options
        </Link>
        <span className="hidden text-zinc-600 sm:inline">|</span>
        {SPACE_PREVIEW_OPTIONS.map((opt) => {
          const active = pathname === opt.href;
          return (
            <Link
              key={opt.id}
              href={opt.href}
              className={cn(
                "rounded-full px-2.5 py-1 transition-colors",
                active
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:bg-white/10 hover:text-zinc-100",
              )}
            >
              {opt.name}
              {opt.recommended ? " ★" : ""}
            </Link>
          );
        })}
        <Link href="/" className="ml-auto text-zinc-500 hover:text-zinc-300">
          Live site
        </Link>
      </div>
    </div>
  );
}
