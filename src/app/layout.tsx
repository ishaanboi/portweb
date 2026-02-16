import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StarsCanvas from "@/components/canvas/Stars";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ishaan Pant | Portfolio",
  description: "Full Stack Developer & AI Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-primary relative`}>
        <div className="relative z-0 bg-primary">
          {children}
          <StarsCanvas />
        </div>
      </body>
    </html>
  );
}
