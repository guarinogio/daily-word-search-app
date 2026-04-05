import type { Metadata } from "next";
import "./globals.css";

import { AppHeader } from "@/components/app-shell/app-header";

export const metadata: Metadata = {
  title: "Daily Word Search",
  description: "Modern mobile-first word search frontend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.08),_transparent_30%),radial-gradient(circle_at_bottom,_rgba(251,191,36,0.08),_transparent_28%)]">
          <AppHeader />
          {children}
        </div>
      </body>
    </html>
  );
}