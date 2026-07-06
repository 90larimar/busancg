import { NextRequest, NextResponse } from "next/server";
import {
  getPortfolio, savePortfolio,
  getReviews, saveReviews,
  getFAQ, saveFAQ,
  getGallery, saveGallery,
  getSettings, saveSettings,
} from "@/lib/data";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "busancg2025";

function checkAuth(request: NextRequest): boolean {
  return request.headers.get("authorization") === `Bearer ${ADMIN_PASSWORD}`;
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const type = request.nextUrl.searchParams.get("type");

  switch (type) {
    case "portfolio": return NextResponse.json(await getPortfolio());
    case "reviews": return NextResponse.json(await getReviews());
    case "faq": return NextResponse.json(await getFAQ());
    case "gallery": return NextResponse.json(await getGallery());
    case "settings": return NextResponse.json(await getSettings());
    default: return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  if (!checkAuth(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { type, data } = await request.json();

  switch (type) {
    case "portfolio": await savePortfolio(data); break;
    case "reviews": await saveReviews(data); break;
    case "faq": await saveFAQ(data); break;
    case "gallery": await saveGallery(data); break;
    case "settings": await saveSettings(data); break;
    default: return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
