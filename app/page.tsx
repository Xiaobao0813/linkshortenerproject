import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Link2,
  BarChart3,
  Zap,
  ShieldCheck,
  Globe,
  MousePointerClick,
} from "lucide-react";

const features = [
  {
    icon: Link2,
    title: "一鍵縮短網址",
    description:
      "將冗長的網址瞬間轉化為簡潔的短連結，輕鬆分享至任何平台，讓每個連結都更易於傳播。",
  },
  {
    icon: BarChart3,
    title: "即時點擊分析",
    description:
      "追蹤每條短連結的點擊次數與來源，透過清晰的數據儀表板，全面掌握連結的觸及效果。",
  },
  {
    icon: Zap,
    title: "極速跳轉",
    description:
      "基於高效能基礎架構，確保訪客點擊短連結後能以毫秒級速度完成跳轉，零等待、零摩擦。",
  },
  {
    icon: ShieldCheck,
    title: "安全可靠",
    description:
      "所有連結均經過安全驗證，保護您與訪客免於惡意重新導向，讓每次分享都更值得信賴。",
  },
  {
    icon: Globe,
    title: "自訂短網址",
    description:
      "建立專屬品牌的自訂短連結，讓連結更具識別度，提升品牌形象與使用者點擊意願。",
  },
  {
    icon: MousePointerClick,
    title: "簡單直覺的操作",
    description:
      "清爽的介面設計，無需學習成本，登入即可立即建立短連結並開始追蹤成效。",
  },
];

export default async function Home() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center gap-8 px-6 py-24 text-center">
        <div className="flex flex-col items-center gap-4">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            免費開始使用
          </span>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            縮短您的連結，
            <br />
            <span className="text-primary">放大您的影響力</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            LinkShortener 讓您輕鬆將長網址轉換為簡潔的短連結，並提供即時點擊分析，
            協助您深入了解每一條連結的傳播效果。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
            <Button size="lg" className="px-8">
              免費建立帳號
            </Button>
          </SignUpButton>
          <SignInButton mode="modal" forceRedirectUrl="/dashboard">
            <Button size="lg" variant="outline" className="px-8">
              登入帳號
            </Button>
          </SignInButton>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t px-6 py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-3 text-center">
            <h2 className="text-3xl font-bold tracking-tight">核心功能特色</h2>
            <p className="max-w-lg text-muted-foreground">
              從建立短連結到分析點擊數據，LinkShortener 提供您所需的一切工具。
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/60">
                <CardHeader className="gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="size-5" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t px-6 py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            立即開始管理您的連結
          </h2>
          <p className="text-muted-foreground">
            免費註冊，無需信用卡，數秒內即可建立您的第一條短連結。
          </p>
          <SignUpButton mode="modal" forceRedirectUrl="/dashboard">
            <Button size="lg" className="px-10">
              立即免費開始
            </Button>
          </SignUpButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} LinkShortener. All rights reserved.
      </footer>
    </div>
  );
}
