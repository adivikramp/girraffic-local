import { type NextRequest, NextResponse } from "next/server";
import { SERVER } from "@/config/app";

const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const scriptUrl = SERVER.googleSheetsUrl;
    if (!scriptUrl) {
      return NextResponse.json(
        { error: "Server misconfigured" },
        { status: 500 },
      );
    }

    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Upstream error" }, { status: 502 });
    }

    const data = await res.json();
    if (data.error) {
      return NextResponse.json({ error: data.error }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
};

export { POST };
