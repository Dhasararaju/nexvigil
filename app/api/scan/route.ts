import { NextRequest, NextResponse } from "next/server";
import dns from "dns/promises";

interface HeaderAudit {
  name: string;
  present: boolean;
  value: string;
  impact: string;
}

interface ThreatIndicator {
  rule: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "PASS";
  detail: string;
}

const PROTECTED_BRANDS = [
  "paypal",
  "microsoft",
  "google",
  "apple",
  "amazon",
  "netflix",
  "facebook",
  "instagram",
  "whatsapp",
  "linkedin",
  "github",
  "binance",
  "coinbase",
  "metamask",
  "chase",
  "barclays",
  "hsbc",
  "lloyds",
  "natwest",
  "hmrc",
  "govuk",
  "dhl",
  "fedex",
  "royalmail",
  "nexvigil",
];

const SUSPICIOUS_TLDS = [
  ".tk",
  ".ml",
  ".ga",
  ".cf",
  ".gq",
  ".xyz",
  ".top",
  ".click",
  ".link",
  ".work",
  ".zip",
  ".mov",
  ".support",
  ".cam",
  ".icu",
];

const LURE_KEYWORDS = [
  "login",
  "signin",
  "verify",
  "secure",
  "account",
  "update",
  "confirm",
  "wallet",
  "banking",
  "support",
  "recover",
  "password",
  "billing",
  "suspended",
  "urgent",
];

function normalizeHomoglyphs(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/8/g, "b")
    .replace(/@/g, "a")
    .replace(/rn/g, "m")
    .replace(/vv/g, "w");
}

function getRegistrableDomain(hostname: string): string {
  const parts = hostname.toLowerCase().split(".").filter(Boolean);
  if (parts.length <= 2) return hostname.toLowerCase();
  const secondLevelSuffixes = ["co", "org", "gov", "ac", "net", "com"];
  if (
    parts.length >= 3 &&
    parts[parts.length - 1].length === 2 &&
    secondLevelSuffixes.includes(parts[parts.length - 2])
  ) {
    return parts.slice(-3).join(".");
  }
  return parts.slice(-2).join(".");
}

function isOfficialBrandDomain(
  registrableDomain: string,
  brand: string
): boolean {
  return (
    registrableDomain === brand + ".com" ||
    registrableDomain === brand + ".co.uk" ||
    registrableDomain === brand + ".org" ||
    registrableDomain === brand + ".io" ||
    registrableDomain === brand + ".vercel.app"
  );
}

async function lookupDomainAgeDays(
  registrableDomain: string
): Promise<{ ageDays: number | null; createdDate: string | null }> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch("https://rdap.org/domain/" + registrableDomain, {
      signal: controller.signal,
      headers: { Accept: "application/rdap+json" },
    });
    clearTimeout(timer);

    if (!res.ok) return { ageDays: null, createdDate: null };
    const rdap = await res.json();
    const events: { eventAction?: string; eventDate?: string }[] =
      Array.isArray(rdap.events) ? rdap.events : [];
    const regEvent = events.find(
      (e) =>
        e.eventAction === "registration" ||
        e.eventAction === "last changed"
    );

    if (!regEvent || !regEvent.eventDate) {
      return { ageDays: null, createdDate: null };
    }

    const createdMs = Date.parse(regEvent.eventDate);
    if (Number.isNaN(createdMs)) return { ageDays: null, createdDate: null };
    const ageDays = Math.max(
      0,
      Math.floor((Date.now() - createdMs) / (1000 * 60 * 60 * 24))
    );
    return {
      ageDays,
      createdDate: new Date(createdMs).toISOString().slice(0, 10),
    };
  } catch {
    return { ageDays: null, createdDate: null };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawTarget = String(body.target || "").trim();

    if (!rawTarget) {
      return NextResponse.json(
        { error: "Please enter a valid domain or URL to inspect." },
        { status: 400 }
      );
    }

    const normalizedUrl =
      rawTarget.startsWith("http://") || rawTarget.startsWith("https://")
        ? rawTarget
        : "https://" + rawTarget;

    let parsed: URL;
    try {
      parsed = new URL(normalizedUrl);
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format. Example: paypa1-verify.com or github.com" },
        { status: 400 }
      );
    }

    const hostname = parsed.hostname.toLowerCase();
    const pathnameAndQuery = decodeURIComponent(
      (parsed.pathname + parsed.search).toLowerCase()
    );
    const registrableDomain = getRegistrableDomain(hostname);
    const indicators: ThreatIndicator[] = [];
    let riskPoints = 0;

    // 1. Raw IP Hostname or "@" Credential Obfuscation
    const isRawIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    if (isRawIp) {
      riskPoints += 40;
      indicators.push({
        rule: "Direct IP Address Host",
        severity: "CRITICAL",
        detail:
          "URL uses a raw IPv4 address instead of a verified domain name—common in disposable phishing kits.",
      });
    }

    if (rawTarget.includes("@")) {
      riskPoints += 35;
      indicators.push({
        rule: "URL '@' Authority Obfuscation",
        severity: "CRITICAL",
        detail:
          "Contains '@' symbol used to disguise the true destination host behind a fake trusted prefix.",
      });
    }

    // 2. Punycode / IDN Homograph Attack
    if (hostname.includes("xn--")) {
      riskPoints += 35;
      indicators.push({
        rule: "IDN Punycode Homograph Domain",
        severity: "CRITICAL",
        detail:
          "Internationalized punycode ('xn--') detected—frequently abused to render lookalike Unicode characters.",
      });
    }

    // 3. Brand Impersonation / Typosquatting (Hostname + URL Pathname)
    const normalizedHost = normalizeHomoglyphs(hostname);
    const domainBase = registrableDomain.split(".")[0] || "";
    const normalizedBase = normalizeHomoglyphs(domainBase);
    const normalizedPath = normalizeHomoglyphs(pathnameAndQuery);

    const hostMatchedBrand = PROTECTED_BRANDS.find((brand) => {
      if (isOfficialBrandDomain(registrableDomain, brand)) return false;
      return normalizedHost.includes(brand) || normalizedBase.includes(brand);
    });

    const pathMatchedBrand = PROTECTED_BRANDS.find((brand) => {
      if (isOfficialBrandDomain(registrableDomain, brand)) return false;
      return normalizedPath.includes(brand);
    });

    if (hostMatchedBrand) {
      riskPoints += 45;
      indicators.push({
        rule: "Host Brand Impersonation / Lookalike Domain",
        severity: "CRITICAL",
        detail:
          "Hostname mimics '" +
          hostMatchedBrand +
          "' (" +
          hostname +
          ") without matching the official registrable domain.",
      });
    }

    if (pathMatchedBrand) {
      riskPoints += 35;
      indicators.push({
        rule: "URL Path Brand Spoofing ('/" + pathMatchedBrand + "')",
        severity: "CRITICAL",
        detail:
          "URL path references protected brand '" +
          pathMatchedBrand +
          "' while hosted on an unrelated domain (" +
          registrableDomain +
          ")—common on compromised sites.",
      });
    }

    if (!hostMatchedBrand && !pathMatchedBrand) {
      indicators.push({
        rule: "Host & Path Brand Spoofing Check",
        severity: "PASS",
        detail:
          "No deceptive brand typosquatting or character substitution detected in hostname or URL path.",
      });
    }

    // 4. Suspicious TLD & Phishing Lure Keywords (Hostname + Pathname)
    const matchedTld = SUSPICIOUS_TLDS.find((tld) => hostname.endsWith(tld));
    if (matchedTld) {
      riskPoints += 20;
      indicators.push({
        rule: "High-Risk Top-Level Domain (" + matchedTld + ")",
        severity: "HIGH",
        detail:
          "Uses a TLD associated with automated phishing and throwaway scam campaigns.",
      });
    }

    const hostLures = LURE_KEYWORDS.filter((kw) => hostname.includes(kw));
    const subdomainDepth = hostname.split(".").length - 2;
    if (hostLures.length >= 2 || (hostLures.length >= 1 && subdomainDepth >= 2)) {
      riskPoints += 25;
      indicators.push({
        rule: "Credential-Lure Subdomain Pattern",
        severity: "HIGH",
        detail:
          "Combines urgency/login keywords (" +
          hostLures.join(", ") +
          ") across nested subdomains.",
      });
    }

    const pathLures = LURE_KEYWORDS.filter((kw) =>
      pathnameAndQuery.includes(kw)
    );
    const isAnyOfficialBrand = PROTECTED_BRANDS.some((b) =>
      isOfficialBrandDomain(registrableDomain, b)
    );

    if (
      !isAnyOfficialBrand &&
      (pathLures.length >= 2 || (pathLures.length >= 1 && Boolean(pathMatchedBrand)))
    ) {
      riskPoints += 25;
      indicators.push({
        rule: "Phishing Lure Keywords in URL Path",
        severity: "HIGH",
        detail:
          "URL path contains credential-harvesting keywords (" +
          pathLures.join(", ") +
          ") inside '" +
          parsed.pathname +
          "'.",
      });
    }

    // 5. Resolve Live DNS & Check RDAP Domain Age in Parallel
    const [dnsResult, rdapInfo] = await Promise.all([
      dns
        .lookup(hostname, { all: true })
        .then((records) => records.map((r) => r.address))
        .catch(() => null),
      lookupDomainAgeDays(registrableDomain),
    ]);

    if (!dnsResult || dnsResult.length === 0) {
      return NextResponse.json(
        {
          error:
            "NXDOMAIN: '" +
            hostname +
            "' does not exist in global DNS (unregistered or already taken down).",
        },
        { status: 422 }
      );
    }

    if (rdapInfo.ageDays !== null) {
      if (rdapInfo.ageDays <= 30) {
        riskPoints += 35;
        indicators.push({
          rule: "Newly Registered Domain (" + rdapInfo.ageDays + " days old)",
          severity: "CRITICAL",
          detail:
            "Registered on " +
            rdapInfo.createdDate +
            ". Domains under 30 days old carry elevated phishing probability.",
        });
      } else if (rdapInfo.ageDays <= 180) {
        riskPoints += 15;
        indicators.push({
          rule: "Young Domain Registration (" + rdapInfo.ageDays + " days old)",
          severity: "MEDIUM",
          detail:
            "Registered on " +
            rdapInfo.createdDate +
            ". Verify ownership before entering credentials.",
        });
      } else {
        indicators.push({
          rule: "Established Domain Age (" + rdapInfo.ageDays + " days)",
          severity: "PASS",
          detail:
            "Domain registered on " +
            rdapInfo.createdDate +
            " with established registry history.",
        });
      }
    }

    // 6. Live Server-to-Server HTTP & HTML Content Inspection
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const startTime = Date.now();

    let response: Response;
    try {
      response = await fetch(parsed.toString(), {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent": "NexVigil-SOC-PhishingScanner/4.2",
        },
      });
    } catch {
      clearTimeout(timeout);
      return NextResponse.json(
        {
          error:
            "Target resolved in DNS (" +
            dnsResult[0] +
            ") but refused or timed out on HTTPS connection.",
        },
        { status: 502 }
      );
    }
    clearTimeout(timeout);

    const latencyMs = Date.now() - startTime;
    const finalUrl = response.url;
    const isHttps = finalUrl.startsWith("https://");

    if (!isHttps) {
      riskPoints += 30;
      indicators.push({
        rule: "Unencrypted HTTP Transport",
        severity: "CRITICAL",
        detail:
          "Site does not enforce HTTPS encryption—submitted passwords or card details are exposed in plaintext.",
      });
    }

    // Inspect HTML for Credential Harvesting Forms
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      const htmlSample = (await response.text()).slice(0, 60000).toLowerCase();
      const hasPasswordField =
        htmlSample.includes('type="password"') ||
        htmlSample.includes("type='password'");
      const hasCardField =
        htmlSample.includes("cardnumber") ||
        htmlSample.includes("cc-number") ||
        htmlSample.includes("cvv");

      if (
        hasPasswordField &&
        (hostMatchedBrand ||
          pathMatchedBrand ||
          matchedTld ||
          pathLures.length >= 2 ||
          !isHttps)
      ) {
        riskPoints += 30;
        indicators.push({
          rule: "High-Risk Credential Harvesting Form",
          severity: "CRITICAL",
          detail:
            "Live HTML contains a password input field on a URL exhibiting spoofing, path lure, or unencrypted risk signals.",
        });
      } else if (hasCardField && !isHttps) {
        riskPoints += 35;
        indicators.push({
          rule: "Insecure Payment Card Input",
          severity: "CRITICAL",
          detail:
            "Payment card input detected without valid HTTPS transport security.",
        });
      }
    }

    // 7. Audit HTTP Security Headers
    const checks: { key: string; label: string; impact: string }[] = [
      {
        key: "strict-transport-security",
        label: "Strict-Transport-Security (HSTS)",
        impact: "Prevents SSL-stripping & protocol downgrade attacks",
      },
      {
        key: "content-security-policy",
        label: "Content-Security-Policy (CSP)",
        impact: "Mitigates Cross-Site Scripting (XSS) & data injection",
      },
      {
        key: "x-frame-options",
        label: "X-Frame-Options",
        impact: "Blocks clickjacking via unauthorized iframe embedding",
      },
      {
        key: "x-content-type-options",
        label: "X-Content-Type-Options",
        impact: "Stops MIME-sniffing content confusion exploits",
      },
      {
        key: "referrer-policy",
        label: "Referrer-Policy",
        impact: "Prevents sensitive URL path leakage to third parties",
      },
      {
        key: "permissions-policy",
        label: "Permissions-Policy",
        impact: "Restricts browser camera, mic, and geolocation APIs",
      },
    ];

    const headerAudits: HeaderAudit[] = checks.map((item) => {
      const val = response.headers.get(item.key);
      return {
        name: item.label,
        present: Boolean(val),
        value: val || "Missing",
        impact: item.impact,
      };
    });

    const passedHeaders = headerAudits.filter((h) => h.present).length;
    if (passedHeaders <= 1) {
      riskPoints += 15;
    }

    const phishingRiskScore = Math.min(100, riskPoints);
    const verdict =
      phishingRiskScore >= 55
        ? "FAKE / HIGH PHISHING RISK"
        : phishingRiskScore >= 25
        ? "SUSPICIOUS / CAUTION"
        : "LEGITIMATE / LOW RISK";

    const securityScore = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          (isHttps ? 25 : 0) +
            (passedHeaders / checks.length) * 75 -
            phishingRiskScore * 0.4
        )
      )
    );

    const grade =
      phishingRiskScore >= 55
        ? "F"
        : securityScore >= 90
        ? "A+"
        : securityScore >= 75
        ? "A"
        : securityScore >= 60
        ? "B"
        : securityScore >= 45
        ? "C"
        : "D";

    return NextResponse.json({
      hostname,
      registrableDomain,
      finalUrl,
      statusCode: response.status,
      statusText: response.statusText,
      isHttps,
      latencyMs,
      resolvedIps: dnsResult,
      domainAgeDays: rdapInfo.ageDays,
      domainCreatedDate: rdapInfo.createdDate,
      serverHeader: response.headers.get("server") || "Hidden / Edge Proxy",
      score: securityScore,
      grade,
      phishingRiskScore,
      verdict,
      indicators,
      headers: headerAudits,
      scannedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error running phishing & security probe." },
      { status: 500 }
    );
  }
}