import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayeb Solutions — Websites, SaaS & AI Automation",
  description:
    "Ayeb Solutions builds high-converting websites, scalable SaaS platforms, and intelligent AI automation systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
