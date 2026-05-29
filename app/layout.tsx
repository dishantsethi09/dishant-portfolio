import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dishant Sethi | Portfolio",
  description: "Portfolio website of Dishant Sethi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}