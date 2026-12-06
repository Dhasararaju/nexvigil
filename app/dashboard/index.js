@'
#!/usr/bin/env node

const NEXVIGIL_BASE_URL =
  process.env.NEXVIGIL_URL || "https://nexvigil-sigma.vercel.app";

async function runHealthAndScanCheck(targetUrl) {
  console.log("====================================================");
  console.log("  NexVigil Zero-Leakage Cybersecurity Platform");
  console.log("  Endpoint: " + NEXVIGIL_BASE_URL);
  console.log("====================================================\n");

  try {
    const blockRes = await fetch(NEXVIGIL_BASE_URL + "/api/blocklist");
    const blockData = await blockRes.json();
    const blockedCount = Array.isArray(blockData.items)
      ? blockData.items.length
      : 0;
    console.log("[OK] Quarantine Registry Online — Deactivated Domains: " + blockedCount);

    if (targetUrl) {
      console.log("[..] Probing target remotely: " + targetUrl);
      const scanRes = await fetch(NEXVIGIL_BASE_URL + "/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: targetUrl }),
      });
      const scanData = await scanRes.json();

      if (!scanRes.ok) {
        console.error("[!] Scan Error:", scanData.error || scanRes.statusText);
        process.exitCode = 1;
        return;
      }

      console.log("[RESULT] Domain:      " + scanData.registrableDomain);
      console.log("[RESULT] Verdict:     " + scanData.verdict);
      console.log("[RESULT] Risk Score:  " + scanData.phishingRiskScore + "/100");
      console.log("[RESULT] Grade:       " + scanData.grade + " (" + scanData.score + "/100)");
    } else {
      console.log("\nTip: Run 'node index.js https://example.com/paypal-login' to test a live scan.");
    }
  } catch (err) {
    console.error("[ERROR] Unable to reach NexVigil API:", err.message);
    process.exitCode = 1;
  }
}

runHealthAndScanCheck(process.argv[2]);
'@ | Set-Content -Path .\index.js -Encoding UTF8; Test-Path .\index.js