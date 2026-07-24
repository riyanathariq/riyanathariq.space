"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Wrench,
  BookOpen,
  FlaskConical,
  Server,
  Activity,
  HeartPulse,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

const iconMap = {
  health: HeartPulse,
  tools: Wrench,
  blog: BookOpen,
  labs: FlaskConical,
  api: Server,
  status: Activity,
} as const;

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Server;

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Card
        className={cn(
          "group relative flex h-full flex-col overflow-hidden border-border/70 bg-card/60 backdrop-blur transition-colors hover:border-foreground/20",
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80",
            service.accent,
          )}
        />
        <CardHeader className="relative space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl border border-border/80 bg-background/50">
              <Icon className="size-5" />
            </div>
            <Badge variant="secondary" className="capitalize">
              {service.status === "live" ? "Live" : "Soon"}
            </Badge>
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl tracking-tight">
              {service.name}
            </CardTitle>
            <p className="font-mono text-xs text-muted-foreground">
              {service.subdomain}
            </p>
          </div>
        </CardHeader>
        <CardContent className="relative flex-1">
          <CardDescription className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {service.description}
          </CardDescription>
        </CardContent>
        <CardFooter className="relative mt-auto">
          {service.status === "live" ? (
            <Button
              className="w-full sm:w-auto"
              render={
                <Link
                  href={service.url}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {service.cta}
              <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          ) : (
            <Button className="w-full sm:w-auto" disabled>
              Coming Soon
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
