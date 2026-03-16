import "./globals.css";
import { AppShell } from "@/components/layout/app-shell";

export const metadata = {
  title: "Hologram OS",
  description: "GitHub plug and play repository"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
