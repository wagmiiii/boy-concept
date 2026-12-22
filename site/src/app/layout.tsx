import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boy Concept — Cinematographer & Director",
  description:
    "Selected work by Boy Concept (Emmanuel Feranmi Odeyale), cinematographer and director in Kano, Nigeria. Creative director of Alpha Movies Ltd.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
