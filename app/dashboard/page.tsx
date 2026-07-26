import { auth } from "@clerk/nextjs/server";
import { getUserLinks } from "@/data/links";
import { CreateLinkButton } from "./create-link-button";
import { LinkCard } from "./link-card";

export default async function DashboardPage() {
  const { userId } = await auth();
  const links = await getUserLinks(userId!);

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">我的連結</h1>
          <CreateLinkButton />
        </div>
        {links.length === 0 ? (
          <p className="text-muted-foreground">尚未建立任何連結。</p>
        ) : (
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <LinkCard key={link.id} link={link} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
