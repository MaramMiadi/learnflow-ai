import { NextRequest, NextResponse } from "next/server";

const AI_TUTOR_URL =
  process.env.AI_TUTOR_SERVICE_URL || "http://ai-tutor-service:8002";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string; lessonId: string }> }
) {
  const { userId, lessonId } = await params;
  try {
    const upstream = await fetch(
      `${AI_TUTOR_URL}/history/${userId}/${lessonId}`
    );

    if (!upstream.ok) {
      const errorText = await upstream.text();
      return NextResponse.json(
        { error: "AI Tutor service error", detail: errorText },
        { status: upstream.status }
      );
    }

    const data = await upstream.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("[ai-tutor/history] proxy error:", err);
    return NextResponse.json(
      { error: "Failed to reach AI Tutor service" },
      { status: 502 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ userId: string; lessonId: string }> }
) {
  const { userId, lessonId } = await params;
  try {
    const upstream = await fetch(
      `${AI_TUTOR_URL}/history/${userId}/${lessonId}`,
      { method: 'DELETE' }
    );

    if (!upstream.ok) {
      return NextResponse.json({ error: "AI Tutor service error" }, { status: upstream.status });
    }

    return NextResponse.json({ status: "cleared" });
  } catch (err) {
    return NextResponse.json({ error: "Failed to reach AI Tutor service" }, { status: 502 });
  }
}
