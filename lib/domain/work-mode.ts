export function getWorkMode(score: number) {
  if (score >= 7) {
    return "Record, write, strategize.";
  }

  if (score >= 5) {
    return "Edit, repurpose, write email.";
  }

  return "Organize proof, clean vault, light admin.";
}
