import { NextResponse } from "next/server";

type GenerateEmailRequest = {
  prompt?: string;
  subject?: string;
  to?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GenerateEmailRequest;
    const prompt = (body.prompt || "").trim();

    // simulate latency
    await new Promise((r) => setTimeout(r, 800));

    const generated =
      prompt.length > 0
        ? ["Hello,", "", prompt, "", "Best regards,", "Wizard App"].join("\n")
        : [
            "Hello,",
            "",
            "This is a generated email from Wizard App. Please replace this content with your message.",
            "",
            "Best regards,",
            "Wizard App",
          ].join("\n");

    return NextResponse.json({ body: generated });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
