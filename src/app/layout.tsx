import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Growth Hub - Silentboom Digital",
  description: "Manage your leads, reviews and grow your business — all in one place.",
  icons: {
    icon: "/silentboom-logo.png",
    shortcut: "/silentboom-logo.png",
    apple: "/silentboom-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#F8FAFC] text-slate-900 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
