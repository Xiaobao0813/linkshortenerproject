import { getLinkByShortCode } from "@/data/links";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ shortcode: string }> },
) {
  const { shortcode } = await params;
  const link = await getLinkByShortCode(shortcode);

  if (!link) {
    return new NextResponse("Not Found", { status: 404 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(link.url);
  } catch {
    return new NextResponse("Bad Request", { status: 400 });
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return new NextResponse("Bad Request", { status: 400 });
  }

  return NextResponse.redirect(link.url, { status: 307 });
}
