import { NextResponse } from "next/server";
import { getById } from "@/server/stores/wizardsStore";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const wizard = getById(id);
  if (!wizard) {
    return NextResponse.json(
      { error: "Not found", receivedId: id },
      { status: 404 }
    );
  }
  return NextResponse.json(wizard);
}
