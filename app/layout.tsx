import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { zhTW } from "@clerk/localizations";
import { Button } from "@/components/ui/button";
import { shadcn } from "@clerk/ui/themes";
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
  title: "LinkShortener",
  description:
    "輕鬆將長網址轉換為簡潔短連結，並即時追蹤點擊分析。免費開始使用。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-TW"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider localization={zhTW} appearance={{ theme: shadcn }}>
          <header className="flex justify-between items-center px-6 py-4 border-b">
            <span className="text-xl font-bold text-foreground">
              LinkShortener
            </span>
            <Show when="signed-out">
              <div className="flex gap-2">
                <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                  <Button variant="secondary">登入</Button>
                </SignInButton>
                <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
                  <Button>註冊</Button>
                </SignUpButton>
              </div>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
