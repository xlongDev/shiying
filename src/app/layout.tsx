import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { SoundManager } from "@/components/sound-manager";
import { PwaRegister } from "@/components/pwa-register";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: "拾影 · 抖音无水印下载",
  description:
    "极简、极速、无水印。支持抖音视频、图集高清无水印下载，液态玻璃界面，暗夜模式，丰富音效反馈。",
  keywords: ["抖音无水印下载", "无水印", "视频下载", "图集下载", "douyin downloader"],
  authors: [{ name: "xlongDev" }],
  applicationName: "拾影",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "拾影",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
    shortcut: "/icon-192.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "拾影 · 抖音无水印下载",
    description: "极简、极速、无水印的液态玻璃下载工具",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a14" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <PwaRegister />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <SoundManager>
            <MotionConfig reducedMotion="user">
              {children}
              <SonnerToaster position="top-center" theme="system" richColors closeButton />
            </MotionConfig>
          </SoundManager>
        </ThemeProvider>
      </body>
    </html>
  );
}
