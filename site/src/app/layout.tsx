import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boy Concept — Creative Director, DOP & Editor",
  description:
    "Selected work by Boy Concept (Emmanuel Feranmi Odeyale), creative director, director of photography and editor in Nigeria. Creative director of Alpha Movies Ltd.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-bg text-fg">{children}</body>
    </html>
  );
}
