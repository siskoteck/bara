import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST() {
  revalidatePath("/", "layout");
  revalidatePath("/artisans", "page");
  revalidatePath("/sos-urgence", "page");
  return NextResponse.json({ ok: true });
}