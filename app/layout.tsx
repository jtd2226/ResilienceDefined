import type { Metadata } from "next";
import { Geist, Geist_Mono, Fira_Sans_Condensed } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const firaSansCondensed = Fira_Sans_Condensed({
  variable: "--font-fira-sans-condensed",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Resilience Defined | Personal Training",
  description: "Website for Resilience Defined, a personal training business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${firaSansCondensed.variable} ${firaSansCondensed.className} antialiased`}
      >
        <header className="header-nav">
          <span className="main-logo">
            <Image
              src="/logo.svg"
              alt="Company logo"
              width={120}
              height={120}
              priority
            />
            <span>RESILIENCE</span>
            <span>DEFINED</span>
            {/* <h1 className="tagline">REDEFINE YOUR LIMITS</h1> */}
          </span>
        </header>
        {children}
        <footer className="section">
          <a className="section-info" href="tel:+1210-812-9630">
            <span className="section-link">
              <span className="section-icon">
                <Image
                  src="/img/phone-icon.svg"
                  alt="Telephone"
                  width={50}
                  height={50}
                  priority
                />
              </span>
            </span>
            <span>210-812-9630</span>
          </a>
          <a className="section-info" href="mailto:jswells18@gmail.com">
            <span className="section-link">
              <span className="section-icon">
                <Image
                  src="/img/email-icon.svg"
                  alt="Email"
                  width={50}
                  height={50}
                  priority
                />
              </span>
            </span>
            <span>jswells18@gmail.com</span>
          </a>
        </footer>
      </body>
    </html>
  );
}
