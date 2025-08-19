import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ALO",
  description: "Track your AI usage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <div className="flex-1">
          {children}
        </div>
        
        {/* Footer */}
        <footer className="font-mono bg-white px-6 py-6">
          <div className="text-center">
            <div className="flex justify-center gap-8">
              <a 
                href="/a/privacy" 
                className="text-sm text-gray-600 hover:text-black transition-colors"
              >
                Privacy
              </a>
              <a 
                href="/a/support" 
                className="text-sm text-gray-600 hover:text-black transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}