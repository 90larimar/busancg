import { NextResponse } from "next/server";
import { SITE, socialLinks } from "@/lib/constants";

// Old cached clients must not receive a success receipt for a retired form.
export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: "온라인 견적 접수는 종료되었습니다. 전화 또는 카카오톡으로 문의해 주세요.",
      phone: SITE.phone,
      kakaoUrl: socialLinks.kakaoChannel,
    },
    { status: 410 }
  );
}
