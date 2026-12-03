import type { Metadata } from "next";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ZERO SIGNAL — Independent Archive Node", template: "%s · ZERO SIGNAL" },
  description: "An unknown signal. An incomplete archive. A trail worth following.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru"><body>
      <div className="site-shell">
        <SiteHeader />
        <main className="site-main">{children}</main>
        <footer className="site-footer">
          <span>ZERO SIGNAL / ARCHIVE NODE 07</span>
          <span>FICTIONAL INTERACTIVE EXPERIENCE · <Link href="/privacy">ПРИВАТНОСТЬ</Link></span>
          <span>NO SIGNAL IS FINAL</span>
        </footer>
      </div>
      <Analytics />
    </body></html>
  );
}