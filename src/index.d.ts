export interface ReasonCodePlaybook {
  slug: string;
  network: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  creatorWinRateBenchmark: string;
  responseDeadlineDays: number;
  disputeFeeRange: string;
  compellingEvidence: string[];
  rebuttalTemplate: string;
  preventionSteps: string[];
}

export interface DisputePacketInput {
  reasonCode?: string;
  creatorBrand: string;
  creatorHandle: string;
  platformName?: string;
  transactionId: string;
  transactionDateIso: string;
  amountUsd: number;
  subscriberHandle: string;
  subscriberIpMatch?: boolean;
  threeDSecureAuthenticated?: boolean;
  priorUndisputedCount?: number;
  mediaDescription: string;
  mediaAccessedCount?: number;
  exhibits?: string[];
}

export const REASON_CODES: ReasonCodePlaybook[];
export function getReasonCodePlaybook(codeOrSlug: string): ReasonCodePlaybook | null;
export function buildDisputeEvidenceMarkdown(input: DisputePacketInput): string;
