import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "FBDownloader - Fast, Secure Video Downloader",
  description: "Download Facebook videos in high quality for free. Fast, secure, and easy to use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-surface-container text-on-surface min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {/* TopAppBar */}
          <header className="bg-surface dark:bg-inverse-surface docked full-width top-0 sticky z-50 shadow-sm flex justify-between items-center w-full px-gutter md:px-stack-lg max-w-container-max mx-auto h-16">
            <Link href="/" className="text-2xl font-bold text-primary dark:text-inverse-primary">
              FBDownloader
            </Link>
            <nav className="hidden md:flex items-center gap-stack-md h-full">
              <Link href="/" className="text-on-surface-variant dark:text-surface-variant font-medium hover:text-primary transition-all duration-200 px-3 py-2 rounded-lg text-sm">
                Home
              </Link>
              <Link href="/how-to" className="text-on-surface-variant dark:text-surface-variant font-medium hover:text-primary transition-all duration-200 px-3 py-2 rounded-lg text-sm">
                How to
              </Link>
              <Link href="/faq" className="text-on-surface-variant dark:text-surface-variant font-medium hover:text-primary transition-all duration-200 px-3 py-2 rounded-lg text-sm">
                FAQ
              </Link>
              <Link href="/contact" className="text-on-surface-variant dark:text-surface-variant font-medium hover:text-primary transition-all duration-200 px-3 py-2 rounded-lg text-sm">
                Contact
              </Link>
            </nav>
            <button className="hidden md:flex items-center gap-2 bg-primary text-on-primary font-bold px-4 py-2 rounded-lg hover:bg-primary-container transition-colors transform active:scale-95 transition-transform duration-150 text-sm">
              <span className="material-symbols-outlined text-[18px]">favorite</span>
              Donate
            </button>
            <button className="md:hidden text-on-surface">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </header>

          <main className="flex-grow flex flex-col items-center px-gutter py-stack-lg w-full max-w-container-max mx-auto gap-stack-lg">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-surface-container-low dark:bg-inverse-surface full-width bottom-0 flex flex-col md:flex-row justify-between items-center w-full px-gutter py-stack-md max-w-container-max mx-auto gap-stack-sm border-t border-outline-variant dark:border-outline mt-auto">
            <div className="text-xl font-bold text-on-surface dark:text-inverse-on-surface mb-stack-sm md:mb-0">
              FBDownloader
            </div>
            <nav className="flex flex-wrap justify-center gap-gutter mb-stack-sm md:mb-0">
              <Link href="/" className="text-on-surface dark:text-inverse-on-surface font-semibold underline text-sm hover:text-primary transition-colors">Home</Link>
              <Link href="/terms" className="text-on-surface-variant dark:text-surface-variant text-sm hover:text-primary transition-colors">T&C</Link>
              <Link href="/privacy" className="text-on-surface-variant dark:text-surface-variant text-sm hover:text-primary transition-colors">Privacy</Link>
              <Link href="/contact" className="text-on-surface-variant dark:text-surface-variant text-sm hover:text-primary transition-colors">Contact</Link>
              <Link href="/faq" className="text-on-surface-variant dark:text-surface-variant text-sm hover:text-primary transition-colors">FAQ</Link>
            </nav>
            <div className="text-sm text-on-surface-variant text-center md:text-right">
              © 2024 FBDownloader. Fast, secure, and reliable video tools.
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
