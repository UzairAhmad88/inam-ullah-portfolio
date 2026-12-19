import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inam Ullah Hashami | Web Developer & UI/UX Designer",
  description:
    "Inam Ullah Hashami is a web developer and UI/UX designer studying computer science at IMSciences, Peshawar.",
  openGraph: {
    title: "Inam Ullah Hashami | Web Developer & UI/UX Designer",
    description: "Web development, software development, and UI/UX design by Inam Ullah Hashami.",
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
