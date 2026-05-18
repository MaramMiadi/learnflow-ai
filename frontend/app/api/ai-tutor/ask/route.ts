import { NextRequest, NextResponse } from "next/server";

const AI_TUTOR_URL =
  process.env.AI_TUTOR_SERVICE_URL || "http://ai-tutor-service:8002";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const upstream = await fetch(`${AI_TUTOR_URL}/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!upstream.ok) {
      const error = await upstream.text();
      return NextResponse.json(
        { error: "AI Tutor service error", detail: error },
        { status: upstream.status }
      );
    }

    // Pass through streaming response from ai-tutor-service
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (err) {
    console.error("[ai-tutor/ask] proxy error:", err);
    return NextResponse.json(
      { error: "Failed to reach AI Tutor service" },
      { status: 502 }
    );
  }
}
