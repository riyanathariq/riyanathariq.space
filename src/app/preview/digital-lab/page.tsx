import type { Metadata } from "next";

import { DigitalLabView } from "@/components/preview/views/digital-lab";

export const metadata: Metadata = {
  title: "Preview · Digital Lab",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DigitalLabView />;
}
