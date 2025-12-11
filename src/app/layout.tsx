import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrightSmile Landing | Training Project",
  description: "High-converting local lead-gen landing page practice project.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
