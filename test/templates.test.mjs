import test from "node:test";
import assert from "node:assert/strict";
import {
  REASON_CODES,
  getReasonCodePlaybook,
  buildDisputeEvidenceMarkdown,
} from "../src/index.mjs";

test("REASON_CODES loads all 15 card-network and MCC 5967 playbooks", () => {
  assert.equal(REASON_CODES.length, 15);
  const visa104 = getReasonCodePlaybook("10.4");
  assert.ok(visa104);
  assert.equal(visa104.network, "Visa");
});

test("buildDisputeEvidenceMarkdown renders structured Visa 10.4 CE 3.0 packet", () => {
  const md = buildDisputeEvidenceMarkdown({
    reasonCode: "10.4",
    creatorBrand: "Aurora Studio",
    creatorHandle: "aurora_official",
    platformName: "Fankare",
    transactionId: "TXN-90210",
    transactionDateIso: "2026-11-24",
    amountUsd: 49.99,
    subscriberHandle: "buyer_42",
    subscriberIpMatch: true,
    threeDSecureAuthenticated: true,
    priorUndisputedCount: 3,
    mediaDescription: "14-minute 4K custom video + 12 vault photos",
    mediaAccessedCount: 18,
  });

  assert.ok(md.includes("VISA CODE 10.4"));
  assert.ok(md.includes("TXN-90210"));
  assert.ok(md.includes("3 prior undisputed transaction(s)"));
});
