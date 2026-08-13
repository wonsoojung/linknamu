import { NextRequest, NextResponse } from "next/server";
import { getMongoClientPromise } from "@/lib/mongodb";

export async function POST(request: NextRequest) {
  const { linkId } = await request.json();

  if (!linkId || typeof linkId !== "string") {
    return NextResponse.json({ error: "linkId가 필요합니다." }, { status: 400 });
  }

  try {
    const client = await getMongoClientPromise();
    const db = client.db("linknamu");
    await db
      .collection("clicks")
      .updateOne({ linkId }, { $inc: { count: 1 } }, { upsert: true });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
    return NextResponse.json({ error: "클릭 수 기록에 실패했습니다." }, { status: 500 });
  }
}
