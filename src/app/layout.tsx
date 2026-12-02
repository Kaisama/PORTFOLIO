import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL to the project's production domain
  // (the custom domain once one is added), so share previews follow the live URL.
  metadataBase: new URL(
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || "akshat-bisht-portfolio.vercel.app"}`
  ),
  title: "Akshat Bisht — Full-Stack Software Engineer | MERN, Shopify, Custom CMS & AI",
  description: "Portfolio of Akshat Bisht, a software engineer with nearly 3 years of experience shipping production web applications, MERN SaaS products, custom Fabric.js canvas tools, Shopify stores, and WordPress plugins.",
  keywords: [
    "Akshat Bisht",
    "Software Engineer",
    "Full Stack Developer",
    "MERN Stack",
    "React Developer",
    "Next.js",
    "Shopify Developer",
    "WordPress Plugin Developer",
    "Fabric.js Canvas",
    "MapLibre GL"
  ],
  authors: [{ name: "Akshat Bisht" }],
  openGraph: {
    title: "Akshat Bisht — Software Engineer Portfolio",
    description: "Production web applications, MERN platforms, interactive canvas configurators, and custom Shopify & WordPress engineering.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshat Bisht — Software Engineer Portfolio",
    description: "Production web applications, MERN platforms, interactive canvas configurators, and custom Shopify & WordPress engineering.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#030712] text-white">
        {children}
      </body>
    </html>
  );
}
