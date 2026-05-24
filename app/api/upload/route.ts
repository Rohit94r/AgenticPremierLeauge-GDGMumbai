import { NextResponse } from "next/server";
import { analyzeRepository } from "@/server/repo/analyzer";
import { extractZipSourceFiles } from "@/server/repo/upload";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Attach a ZIP file with field name `file`." }, { status: 400 });
  }

  const files = await extractZipSourceFiles(file);
  const analysis = await analyzeRepository({
    name: file.name.replace(/\.zip$/i, ""),
    files
  });

  return NextResponse.json({ analysis });
}
