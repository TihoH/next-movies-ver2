import { getDataApi } from "@/lib/api/baseAPI";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const type = searchParams.get("type");
  const path = searchParams.get("path");



  const data = await getDataApi(
    `/${type}/${path}`,
    { language: "ru" ,   revalidate: 86400 },
    86400,
  );



  return NextResponse.json(data);
}