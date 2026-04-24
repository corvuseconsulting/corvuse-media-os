import { PermissionStatus } from "@/lib/domain/types";

type ProofStrengthInput = {
  beforeState: string;
  afterState: string;
  measurableResult: string;
  timeframe: string;
  quote: string;
  mechanismUsed: string;
  permissionStatus: PermissionStatus;
};

export function calculateProofStrength(proof: ProofStrengthInput) {
  const hasBeforeAfter = proof.beforeState && proof.afterState ? 20 : 0;
  const hasMetric = proof.measurableResult ? 25 : 0;
  const hasQuote = proof.quote ? 20 : 0;
  const hasTimeframe = proof.timeframe ? 15 : 0;
  const hasMechanism = proof.mechanismUsed ? 10 : 0;
  const permissionApproved = proof.permissionStatus === "approved" ? 10 : 0;

  return hasBeforeAfter + hasMetric + hasQuote + hasTimeframe + hasMechanism + permissionApproved;
}
