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
  "title": "Virtual Interviewer | Nicole Cheng",
  "description": "Practice answering interview questions in an interactive chat.",
  "authors": [
    {
      "name": "Nicole Cheng",
      "url": "https://nicobeep.github.io/nicolecheng/about.html"
    }
  ],
  "openGraph": {
    "title": "Virtual Interviewer | Nicole Cheng",
    "description": "Practice answering interview questions in an interactive chat.",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "Virtual Interviewer | Nicole Cheng",
    "description": "Practice answering interview questions in an interactive chat."
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
