import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://citadel-iam.vercel.app"),
  title: "Citadel | Modern IAM & Access Governance",
  description:
    "Self-administered Identity and Access Management with declarative JSON policies, hard permission boundaries, and real-time policy simulation.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Citadel | Modern IAM & Access Governance",
    description:
      "Self-administered Identity and Access Management with declarative JSON policies, hard permission boundaries, and real-time policy simulation.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Citadel | Modern IAM & Access Governance",
    description:
      "Self-administered Identity and Access Management with declarative JSON policies and hard permission boundaries.",
  },
  icons: {
    icon: "/favicon.svg",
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
      className={`dark ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#010100] text-white font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
