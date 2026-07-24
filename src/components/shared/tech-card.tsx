"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TechCategory, TechItem } from "@/types";

function ProficiencyDots({ level }: { level: TechItem["proficiency"] }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Proficiency ${level} of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "size-1.5 rounded-full",
            i < level ? "bg-foreground" : "bg-muted-foreground/30",
          )}
        />
      ))}
    </div>
  );
}

function TechIcon({ name, icon }: { name: string; icon: string }) {
  return (
    <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-md border border-border/70 bg-background/70">
      <Image
        src={`/icons/stack/${icon}.png`}
        alt={`${name} icon`}
        width={18}
        height={18}
        className="opacity-90"
      />
    </span>
  );
}

function TechRow({ item, index }: { item: TechItem; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03, duration: 0.35 }}
      className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/50"
    >
      <div className="flex items-center gap-3">
        <TechIcon name={item.name} icon={item.icon} />
        <span className="text-sm font-medium">{item.name}</span>
      </div>
      <ProficiencyDots level={item.proficiency} />
    </motion.li>
  );
}

interface TechCardProps {
  category: TechCategory;
  index?: number;
}

export function TechCard({ category, index = 0 }: TechCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Card className="h-full border-border/70 bg-card/50 backdrop-blur">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-medium tracking-tight">
            {category.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-0.5">
            {category.items.map((item, i) => (
              <TechRow key={item.name} item={item} index={i} />
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
