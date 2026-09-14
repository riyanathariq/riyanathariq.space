import type { Metadata } from "next";

import { SystemsEditorialView } from "@/components/preview/views/systems-editorial";

export const metadata: Metadata = {
  title: "Preview · Systems Editorial",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <SystemsEditorialView />;
}
