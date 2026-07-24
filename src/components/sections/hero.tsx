"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";

import { AnimatedBackground } from "@/components/shared/animated-background";
import { SocialLinks } from "@/components/shared/social-links";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { services } from "@/data/services";

export function HeroSection() {
  const featured = services.find((s) => s.id === "website-health-score-ai");
  const tools = services.find((s) => s.id === "tools");

  return (
    <section className="relative isolate overflow-hidden">
      <AnimatedBackground />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 sm:py-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 text-xs font-medium tracking-[0.24em] text-muted-foreground uppercase"
        >
          Personal Engineering Ecosystem
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-4 text-lg text-sky-200/90 sm:text-xl"
        >
          {profile.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          {featured ? (
            <Button
              size="lg"
              className="h-11 px-5"
              render={
                <Link
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              Explore Health Score AI
              <ArrowUpRight />
            </Button>
          ) : null}
          {tools ? (
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-5"
              render={
                <Link
                  href={tools.url}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              Explore Tools
              <ArrowUpRight />
            </Button>
          ) : null}
          <Button
            size="lg"
            variant="secondary"
            className="h-11 px-5"
            render={<Link href={profile.cvUrl} target="_blank" />}
          >
            <Download />
            Download CV
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <SocialLinks items={profile.socials} />
        </motion.div>
      </div>
    </section>
  );
}
