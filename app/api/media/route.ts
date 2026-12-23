import { NextResponse } from "next/server";
import { getByIds } from "@/lib/anilist";

export async function GET(request: Request) {
  const ids = (new URL(request.url).searchParams.get("ids") ?? "").split(",").map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 24);
  if (!ids.length) return NextResponse.json({ media: [] });
  try {
    return NextResponse.json({ media: await getByIds(ids) });
  } catch {
    return NextResponse.json({ media: [] }, { status: 502 });
  }
}
