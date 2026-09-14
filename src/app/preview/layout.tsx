import { PreviewBar } from "@/components/preview/preview-bar";

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark min-h-screen bg-black text-white">
      <PreviewBar />
      {children}
    </div>
  );
}
