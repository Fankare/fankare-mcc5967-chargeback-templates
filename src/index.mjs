import fs from "node:fs";

const codesUrl = new URL("../data/reason-codes.json", import.meta.url);
export const REASON_CODES = JSON.parse(fs.readFileSync(codesUrl, "utf8"));

export function getReasonCodePlaybook(codeOrSlug) {
  const q = String(codeOrSlug || "").trim().toLowerCase();
  return (
    REASON_CODES.find(
      (r) => r.slug === q || r.code.toLowerCase() === q || `${r.network.toLowerCase()}-${r.code.toLowerCase()}` === q,
    ) || null
  );
}

/**
 * Generates a structured, bank-ready Markdown representment packet for MCC 5967 digital creator disputes.
 */
export function buildDisputeEvidenceMarkdown({
  reasonCode = "10.4",
  creatorBrand,
  creatorHandle,
  platformName = "Fankare",
  transactionId,
  transactionDateIso,
  amountUsd,
  subscriberHandle,
  subscriberIpMatch = true,
  threeDSecureAuthenticated = false,
  priorUndisputedCount = 0,
  mediaDescription,
  mediaAccessedCount = 1,
  exhibits = [],
}) {
  const playbook = getReasonCodePlaybook(reasonCode) || REASON_CODES[0];

  const exhibitLines =
    exhibits.length > 0
      ? exhibits.map((ex, i) => `- **Exhibit ${String.fromCharCode(65 + i)}:** ${ex}`).join("\n")
      : "- **Exhibit A:** Authenticated session delivery & CDN media playback logs\n- **Exhibit B:** Pre-purchase objective media description & checkout Terms consent";

  return `# FORMAL CHARGEBACK REPRESENTMENT PACKET (${playbook.network.toUpperCase()} CODE ${playbook.code})

## 1. Merchant & Transaction Identifiers
- **Creator / Studio:** ${creatorBrand} (@${creatorHandle})
- **Host Platform:** ${platformName} (MCC 5967 Digital Media)
- **Transaction Reference:** \`${transactionId}\`
- **Transaction Date (UTC):** ${transactionDateIso}
- **Disputed Amount:** $${Number(amountUsd).toFixed(2)} USD
- **Reason Code:** ${playbook.network} ${playbook.code} — ${playbook.title}

## 2. Authentication & Compelling Evidence 3.0 Summary
- **Authenticated Account:** @${subscriberHandle}
- **IP & Device Telemetry Match:** ${subscriberIpMatch ? "VERIFIED (Matches account registration & historical sessions)" : "Logged"}
- **3D Secure 2.0 Liability Shift:** ${threeDSecureAuthenticated ? "YES (Authenticated via 3DS2)" : "Standard AVS/CVV Verified"}
- **Historical Undisputed Charges Linked:** ${priorUndisputedCount} prior undisputed transaction(s)

## 3. Digital Delivery & Consumption Telemetry
- **Asset / Tier Specification:** ${mediaDescription}
- **Authenticated Media Views / Downloads:** ${mediaAccessedCount} recorded playback/access event(s) post-authorization

## 4. Attached Documentary Exhibits
${exhibitLines}

## 5. Formal Merchant Rebuttal Statement
${playbook.rebuttalTemplate}

---
*Compiled via mcc5967-chargeback-templates — Interactive PDF Builder: https://fankare.vip/tools/chargeback-evidence-generator*
`;
}
