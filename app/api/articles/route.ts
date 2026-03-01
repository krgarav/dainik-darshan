import { NextResponse } from "next/server";
import { getHomePageData } from "../../../lib/api/articles";
import { fallbackHomePageData } from "../../../lib/api/home-page";

export async function GET() {
  try {
    const data = await getHomePageData();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(fallbackHomePageData);
  }
}

