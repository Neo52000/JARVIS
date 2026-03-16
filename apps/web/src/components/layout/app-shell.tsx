import Link from "next/link";

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/devices", label: "Devices" },
  { href: "/devices/new", label: "New Device" },
  { href: "/packs", label: "Packs" },
  { href: "/mappings", label: "Mappings" },
  { href: "/releases", label: "Releases" },
  { href: "/deployments", label: "Deployments" },
  { href: "/logs", label: "Logs" },
  { href: "/monitoring", label: "Monitoring" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[260px_1fr]">
      <aside className="border-r border-slate-800 bg-slate-950/60 p-5">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Jarvis Display</p>
          <h1 className="mt-2 text-xl font-semibold">Hologram OS</h1>
        </div>
        <nav className="space-y-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
