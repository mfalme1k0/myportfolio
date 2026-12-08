import type { Metadata } from "next";
import "./globals.css";
import "./case-study.css";

export const metadata: Metadata = {
  title: "Fidel Shikokoti | AI Product Builder & Software Engineer",
  description:
    "Backend-first software engineer and AI product builder based in Nairobi, Kenya.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
