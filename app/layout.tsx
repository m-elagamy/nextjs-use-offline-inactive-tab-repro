import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { OfflineStatus } from "./_components/offline-status";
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
  title: "useOffline Inactive Tab Reproduction",
  description: "Minimal reproduction for useOffline visibilitychange behavior",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 p-8 font-sans dark:bg-black dark:text-zinc-50">
        <div className="mx-auto w-full max-w-xl space-y-6">
          <OfflineStatus />
          {children}
        </div>
      </body>
    </html>
  );
}
