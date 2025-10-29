import { NextResponse } from "next/server";
import { getAll, add } from "@/server/stores/wizardsStore";
import type { Wizard } from "@/types/wizard";

export async function GET() {
  return NextResponse.json(getAll());
}

export async function POST(req: Request) {
  const body = (await req.json()) as Omit<Wizard, "id" | "createdAt">;
  const created = add(body);
  return NextResponse.json(created, { status: 201 });
}
