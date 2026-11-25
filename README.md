# `mcc5967-chargeback-templates`

Open-source **MCC 5967 digital creator friendly-fraud rebuttal library**, **Visa Compelling Evidence 3.0 (`10.4`) & Mastercard (`4837` / `4853`) dispute packet generator**, and representment checklists for subscription & PPV creators.

- **Interactive Browser PDF Packet Builder (Free, Zero Uploads):** [Chargeback Evidence Packet Generator](https://fankare.vip/tools/chargeback-evidence-generator)
- **Full Card-Network Playbook Library:** [MCC 5967 Chargeback Reason-Code Hub](https://fankare.vip/chargebacks)
- **Vulnerability Audit:** [Creator Chargeback Risk Calculator](https://fankare.vip/tools/chargeback-risk-calculator)

---

## Covered Card-Network & Platform Codes

- **Visa:** `10.4` (Other Fraud — Card-Absent / CE 3.0), `13.1` (Services Not Received), `13.2` (Cancelled Recurring), `13.3` (Not as Described)
- **Mastercard:** `4837` (No Cardholder Authorization), `4853` (Cardholder Dispute), `4841` (Cancelled Recurring)
- **American Express & Discover:** `F29`, `C08`, `C28`, `UA02`
- **Platforms & High-Risk Gateways:** OnlyFans, Fansly, CCBill / Segpay / Epoch (`MCC 5967`), Stripe & PayPal

---

## Quick Start

```bash
npm install mcc5967-chargeback-templates
```

```js
import { buildDisputeEvidenceMarkdown } from "mcc5967-chargeback-templates";

const packet = buildDisputeEvidenceMarkdown({
  reasonCode: "10.4",
  creatorBrand: "Jade Studio LLC",
  creatorHandle: "jade_cosplay",
  platformName: "Fankare",
  transactionId: "TXN-88412",
  transactionDateIso: "2026-11-24",
  amountUsd: 39.99,
  subscriberHandle: "fan_user99",
  subscriberIpMatch: true,
  priorUndisputedCount: 2,
  mediaDescription: "12-minute 4K PPV video + 10 high-res gallery photos",
  mediaAccessedCount: 14,
});
```

## Built by Fankare

Maintained by **[Fankare](https://fankare.vip)** — where creators keep **90% of earnings** (flat 10% commission) backed by pre-checkout velocity fraud screening and automated MCC 5967 delivery telemetry.

## License

MIT © Aurora Interactive ([fankare.vip](https://fankare.vip))
