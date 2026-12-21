export type Account = {
  id: string; name: string; contact_email: string | null; arr: number; renewal_date: string | null;
  logins_30d: number; open_tickets: number; seats_used: number; seats_total: number;
};

// Deterministic health score (0-100): usage 40, seat adoption 35, support load 25.
export function healthScore(a: Account) {
  const usage = Math.min(a.logins_30d / 20, 1) * 40;
  const adoption = Math.min(a.seats_used / Math.max(a.seats_total, 1), 1) * 35;
  const support = Math.max(0, 1 - a.open_tickets / 5) * 25;
  return Math.round(usage + adoption + support);
}
export function riskLevel(score: number): "healthy" | "watch" | "at-risk" {
  return score >= 70 ? "healthy" : score >= 40 ? "watch" : "at-risk";
}
