import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "88GB | Internship Opportunities 2026",
  description: "Join 88GB (A Schbang Network Company) led by Arjun Dhananjayan. Internships open in Bangalore and Coimbatore.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
