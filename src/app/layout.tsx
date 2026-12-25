import type { Metadata } from "next";
import "./globals.css";
// import SnowfallEffect from "@/components/Snowfall";

export const metadata: Metadata = {
  title: "Dihansi Wickramasinghe | Software Engineer",
  description:
    "Personal portfolio of Dihansi Wickramasinghe, Computer Science and Technology undergraduate and aspiring Software Engineer.",
  keywords: [
    "Dihansi Wickramasinghe",
    "Software Engineer",
    "Web Developer",
    "React",
    "Next.js",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* <SnowfallEffect /> */}
      </body>
    </html>
  );
}