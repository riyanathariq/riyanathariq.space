import { profile } from "@/data/profile";
import { experiences, education } from "@/data/experience";
import { services } from "@/data/services";

export const previewProfile = profile;
export const previewExperiences = experiences.filter((e) =>
  ["vocagame", "privy", "kompas"].includes(e.id),
);
export const previewEducation = education;
export const previewServices = services;

export const PRINCIPLES = [
  {
    title: "Ship reliable paths",
    body: "Prefer boring, observable systems over clever ones — especially when money or identity is on the wire.",
  },
  {
    title: "Make failure visible",
    body: "Logs, metrics, and traces are part of the product. If you can’t see it, you can’t fix it.",
  },
  {
    title: "Build tools you use",
    body: "Website Health Score AI and Tools exist because I needed faster loops — then opened them to others.",
  },
] as const;

export const FLOW = ["Client", "API", "Service", "Queue", "Worker", "DB"] as const;
