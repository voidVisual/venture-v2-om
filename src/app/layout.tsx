import type { Metadata } from "next";
import { IBM_Plex_Sans, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { FloatingActions } from "@/components/FloatingActions";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "lenis/dist/lenis.css";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Venture Civil and Consultancy Services | Structural Audit, Design & NDT Testing",
    template: "%s | Venture Civil and Consultancy Services",
  },
  description:
    "Government Approved Structural Auditor & Consultancy Services in Pune. Structural Audits, NDT Testing, Structural Design, Architectural & Electrical Design, and Retrofitting.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Venture Civil and Consultancy Services",
    title: "Venture Civil and Consultancy Services",
    description: "Considered engineering. Lasting confidence. Structural audits, testing, design, and rehabilitation in Pune.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScrollProvider>
          <a className="skip-link" href="#page-content">
            Skip to content
          </a>
          <Navbar />
          <div id="page-content" tabIndex={-1}>{children}</div>
          <Footer />
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
