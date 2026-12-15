import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const filePath = path.join(process.cwd(), "public", "Ansh_Doshi_Resume.pdf");
  const inline = req.nextUrl.searchParams.has("view");

  try {
    const file = await readFile(filePath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": inline
          ? 'inline; filename="Ansh_Doshi_Resume.pdf"'
          : 'attachment; filename="Ansh_Doshi_Resume.pdf"',
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=3600",
      },
    });
  } catch {
    return new NextResponse("Resume not found", { status: 404 });
  }
}
