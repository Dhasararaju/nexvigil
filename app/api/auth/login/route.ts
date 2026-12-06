import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

interface OperatorAccount {
  email: string;
  passphrase: string;
  mfaCode: string;
  role: string;
  organization: string;
}

function getApprovedOperators(): OperatorAccount[] {
  // Optional production override via Vercel Env Var (JSON array of accounts)
  if (process.env.NEXVIGIL_OPERATORS_JSON) {
    try {
      const parsed = JSON.parse(process.env.NEXVIGIL_OPERATORS_JSON);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // Fall back to default accounts if JSON is malformed
    }
  }

  return [
    {
      email: "admin@nexvigil.io",
      passphrase: "NexVigil#2026!Lead",
      mfaCode: "739204",
      role: "Lead SOC Architect",
      organization: "NexVigil Core",
    },
    {
      email: "analyst@acme-corp.com",
      passphrase: "AcmeShield#2026",
      mfaCode: "518492",
      role: "Enterprise Security Analyst",
      organization: "Acme Corp",
    },
    {
      email: "audit@fintech-uk.co.uk",
      passphrase: "FinTechGuard#2026",
      mfaCode: "604183",
      role: "Compliance Auditor",
      organization: "FinTech UK Ltd",
    },
  ];
}

function signSessionToken(payload: string, secret: string): string {
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return Buffer.from(payload).toString("base64url") + "." + sig;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const passphrase = String(body.passphrase || "").trim();
    const mfaCode = String(body.mfaCode || "").trim();

    if (!email || !passphrase || !mfaCode) {
      return NextResponse.json(
        { error: "Operator email, access passphrase, and 6-digit MFA token are required." },
        { status: 400 }
      );
    }

    const operators = getApprovedOperators();
    const matched = operators.find(
      (op) =>
        op.email.toLowerCase() === email &&
        op.passphrase === passphrase &&
        op.mfaCode === mfaCode
    );

    if (!matched) {
      return NextResponse.json(
        { error: "Invalid credentials or MFA token. Access denied by Zero-Trust Gateway." },
        { status: 401 }
      );
    }

    const secret =
      process.env.NEXVIGIL_AUTH_SECRET || "nexvigil-zero-trust-signing-key-2026";
    const sessionPayload = JSON.stringify({
      email: matched.email,
      role: matched.role,
      organization: matched.organization,
      exp: Date.now() + 1000 * 60 * 60 * 12, // 12-hour session
    });

    const token = signSessionToken(sessionPayload, secret);

    const response = NextResponse.json({
      authenticated: true,
      operator: {
        email: matched.email,
        role: matched.role,
        organization: matched.organization,
      },
    });

    response.cookies.set({
      name: "nexvigil_session",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ loggedOut: true });
  response.cookies.set({
    name: "nexvigil_session",
    value: "",
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return response;
}
