import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SVG Pixel Animation",
  description: "Pixelated hero text animation with GSAP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
