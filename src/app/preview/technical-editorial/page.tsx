import type { Metadata } from "next";

import { TechnicalEditorialView } from "@/components/preview/views/technical-editorial";

export const metadata: Metadata = {
  title: "Preview · Technical Editorial",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TechnicalEditorialView />;
}
