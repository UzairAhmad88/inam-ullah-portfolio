import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inam Ullah Hashami | Web & Software Developer",
  description:
    "Portfolio of Inam Ullah Hashami — computer science student, web developer, software developer and designer.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Inam Ullah Hashami | Developer & Designer",
    description: "Selected work, skills and services by Inam Ullah Hashami.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
