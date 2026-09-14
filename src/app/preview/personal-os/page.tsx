import type { Metadata } from "next";

import { PersonalOsView } from "@/components/preview/views/personal-os";

export const metadata: Metadata = {
  title: "Preview · Personal OS",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PersonalOsView />;
}
