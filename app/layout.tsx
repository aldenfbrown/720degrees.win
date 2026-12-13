import type { Metadata } from "next";
import "@fontsource/press-start-2p/latin-400.css";
import "@fontsource/vt323/latin-400.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "720° | Skate or Die — Arcade Strategy Guide",
  description:
    "Master Skate City, win medals and survive the original Atari skateboarding arcade game.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
