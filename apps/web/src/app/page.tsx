import HologramPlayer from "@/components/hologram-player";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <div className="panel">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-300">Base GitHub plug & play pour Hologram OS.</p>
      </div>
      <HologramPlayer />
    </div>
  );
}
