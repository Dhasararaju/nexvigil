import { NextRequest, NextResponse } from "next/server";

interface BlockedTarget {
  domain: string;
  reason: string;
  riskScore: number;
  blockedAt: string;
  status: "DEACTIVATED";
}

const globalBlocklist = new Map<string, BlockedTarget>();

export async function GET() {
  return NextResponse.json({
    items: Array.from(globalBlocklist.values()),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body.action || "block");
    const rawDomain = String(body.domain || "")
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .split("/")[0];

    if (!rawDomain) {
      return NextResponse.json(
        { error: "Valid domain is required." },
        { status: 400 }
      );
    }

    if (action === "unblock") {
      globalBlocklist.delete(rawDomain);
      return NextResponse.json({
        success: true,
        items: Array.from(globalBlocklist.values()),
      });
    }

    const entry: BlockedTarget = {
      domain: rawDomain,
      reason: String(body.reason || "Flagged as Fake / Phishing by NexVigil"),
      riskScore: Number(body.riskScore || 85),
      blockedAt: new Date().toISOString(),
      status: "DEACTIVATED",
    };

    globalBlocklist.set(rawDomain, entry);

    return NextResponse.json({
      success: true,
      entry,
      items: Array.from(globalBlocklist.values()),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update quarantine blocklist." },
      { status: 500 }
    );
  }
}