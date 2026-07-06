import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { SITE } from "@/lib/constants";

function generateAIEstimate(data: {
  demolitionType: string;
  address: string;
  area?: string;
  businessType: string;
  hasWaste: string;
  needsRestoration: string;
  needsSubsidy: string;
  fileCount: number;
}): string {
  const basePrices: Record<string, { min: number; max: number }> = {
    상가철거: { min: 300, max: 1500 },
    사무실철거: { min: 200, max: 1000 },
    원상복구: { min: 150, max: 800 },
    폐기물처리: { min: 100, max: 500 },
    전체철거: { min: 400, max: 2000 },
    부분철거: { min: 150, max: 800 },
  };

  const price = basePrices[data.demolitionType] || { min: 200, max: 1000 };
  const subsidyNote = data.needsSubsidy === "yes" ? "\n철거지원금 상담 요청이 접수되었습니다. 최대 600만원 지원 가능 여부를 확인해 드립니다." : "";
  const fileNote = data.fileCount > 0 ? `\n업로드 사진 ${data.fileCount}장 기반 1차 분석 완료.` : "";

  return `【AI 1차 견적 안내】

업종: ${data.businessType}
철거 종류: ${data.demolitionType}
위치: ${data.address}${data.area ? ` (${data.area})` : ""}

예상 견적: ${price.min}만원 ~ ${price.max}만원
폐기물: ${data.hasWaste === "yes" ? "포함" : "미포함"}
원상복구: ${data.needsRestoration === "yes" ? "필요" : "불필요"}${subsidyNote}${fileNote}

※ 정확한 견적은 현장 방문 후 확정됩니다.
담당자가 24시간 내 연락드리겠습니다.`;
}

async function sendAdminEmail(quote: Record<string, unknown>) {
  const emailPath = path.join(process.cwd(), "data", "pending-emails.json");
  let emails: unknown[] = [];
  try {
    emails = JSON.parse(await fs.readFile(emailPath, "utf-8"));
  } catch {
    emails = [];
  }
  emails.push({ to: SITE.adminEmail, subject: `[견적신청] ${quote.name}`, body: quote, sentAt: new Date().toISOString() });
  await fs.writeFile(emailPath, JSON.stringify(emails, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;
    const area = (formData.get("area") as string) || "";
    const businessType = formData.get("businessType") as string;
    const demolitionType = formData.get("demolitionType") as string;
    const hasWaste = formData.get("hasWaste") as string;
    const needsRestoration = formData.get("needsRestoration") as string;
    const needsSubsidy = formData.get("needsSubsidy") as string;
    const preferredDate = (formData.get("preferredDate") as string) || "";
    const message = (formData.get("message") as string) || "";

    const files = formData.getAll("files") as File[];
    const uploadDir = path.join(process.cwd(), "public", "uploads", "quotes");
    await fs.mkdir(uploadDir, { recursive: true });

    const savedFiles: string[] = [];
    for (const file of files) {
      if (file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const filename = `${Date.now()}-${file.name}`;
        await fs.writeFile(path.join(uploadDir, filename), buffer);
        savedFiles.push(filename);
      }
    }

    const quoteData = {
      id: Date.now().toString(),
      name, phone, address, area, businessType, demolitionType,
      hasWaste, needsRestoration, needsSubsidy, preferredDate, message,
      files: savedFiles,
      createdAt: new Date().toISOString(),
    };

    const quotesPath = path.join(process.cwd(), "data", "quotes.json");
    let quotes: unknown[] = [];
    try {
      quotes = JSON.parse(await fs.readFile(quotesPath, "utf-8"));
    } catch {
      quotes = [];
    }
    quotes.push(quoteData);
    await fs.mkdir(path.dirname(quotesPath), { recursive: true });
    await fs.writeFile(quotesPath, JSON.stringify(quotes, null, 2));

    await sendAdminEmail(quoteData);

    const aiEstimate = generateAIEstimate({
      demolitionType, address, area, businessType, hasWaste, needsRestoration, needsSubsidy,
      fileCount: savedFiles.length,
    });

    return NextResponse.json({ success: true, aiEstimate });
  } catch (error) {
    console.error("Quote error:", error);
    return NextResponse.json({ success: false, error: "견적 신청 처리 중 오류가 발생했습니다." }, { status: 500 });
  }
}
