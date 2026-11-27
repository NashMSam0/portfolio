import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CornerLogin from "@/components/CornerLogin";
import { ProjectsProvider } from "@/lib/projects-store";
import { AdminAuthProvider } from "@/lib/admin-auth";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} — NASH TECH | Cybersecurity & Full-Stack`,
  description: siteConfig.tagline,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} — NASH TECH`,
    description: siteConfig.tagline,
    url: siteConfig.url,
    siteName: siteConfig.brandName,
    type: "website",
    images: [{ url: siteConfig.profileImage, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary",
    title: `${siteConfig.name} — NASH TECH`,
    description: siteConfig.tagline,
  },
  alternates: { canonical: siteConfig.url },
};

export const viewport: Viewport = {
  themeColor: "#f7f9fc",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}${siteConfig.profileImage}`,
  jobTitle: siteConfig.role,
  address: { "@type": "PostalAddress", addressLocality: siteConfig.location },
  sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full bg-brand-surface font-sans text-brand-navy antialiased">
        <ProjectsProvider>
          <AdminAuthProvider>
            <Navbar />
            {children}
            <Footer />
            <CornerLogin />
          </AdminAuthProvider>
        </ProjectsProvider>
      </body>
    </html>
  );
}
