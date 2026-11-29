import type { Metadata } from "next";
import { Inter, Space_Grotesk, } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdulganiy Ibrahim | .NET Full Stack Developer (C#, ASP.NET Core)",
  description: ".NET full stack developer building with C# and ASP.NET Core, plus Next.js and Express.js. Experienced in PostgreSQL and secure multi tenant architecture.",
  openGraph: {
    title: "Abdulganiy Ibrahim | .NET Full Stack Developer",
    description: "Building with C# and ASP.NET Core, backed by Next.js and Express.js. See projects with PostgreSQL, multi tenant architecture, and Row Level Security.",
    url: "https://abdulganiyibrahimdev.vercel.app",
    siteName: "Abdulganiy Ibrahim",
    images: [
      {
        url: "https://abdulganiyibrahimdev.vercel.app/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdulganiy Ibrahim | .NET Full Stack Developer",
    description: "Building with C# and ASP.NET Core, backed by Next.js and Express.js.",
    images: ["https://abdulganiyibrahimdev.vercel.app/og-image.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full w-full antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden">
        {children}
        <Toaster
          richColors
          expand
          position="top-right"
        />

        <Analytics />
      </body>
    </html>
  );
}
