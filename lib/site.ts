export const modules = [
  { slug: "health", name: "Account Health Engine", tag: "Scoring", body: "Scores every account from 0 to 100 using product usage, seat adoption and support load. The scoring is deterministic and auditable, so every number traces back to its inputs." },
  { slug: "analyst", name: "AI Risk Analyst", tag: "AI analysis", body: "Reads each account's signals and writes the diagnosis: what is driving risk, which factors matter most and which action to take first." },
  { slug: "exposure", name: "Revenue Exposure View", tag: "Quantification", body: "Rolls account risk up into ARR at risk, so leadership sees the dollar value of churn exposure and where to intervene." },
  { slug: "renewals", name: "Renewal Register", tag: "Prioritization", body: "Holds every contract and renewal date beside its health score, so at-risk revenue reaches the front of the queue before the deadline." },
];
export const solutions = [
  { id: "revenue", name: "Protect recurring revenue", line: "Know which ARR is exposed, and why.", detail: "The engine quantifies at-risk ARR across your book and the AI Risk Analyst explains the drivers behind each flagged account." },
  { id: "renewals", name: "Prioritize the renewal queue", line: "Put the contracts that matter first.", detail: "Renewal dates and health scores sit together, so teams work the accounts where intervention changes the outcome." },
  { id: "operations", name: "Direct customer success operations", line: "Replace gut feel with ranked evidence.", detail: "Every account carries a transparent score and an AI-written next step, giving operators a consistent basis for decisions." },
  { id: "leadership", name: "Brief executives with confidence", line: "One view of retention risk in dollars.", detail: "Average health, total ARR and ARR at risk are computed from live account data, ready for revenue and finance reviews." },
];
export const steps = [
  { n: "01", title: "Load account data", body: "Record ARR, renewal date, product logins, seat adoption and open support tickets for each account." },
  { n: "02", title: "The engine scores risk", body: "A deterministic model converts those inputs into a health score and a risk tier, and totals the ARR exposed." },
  { n: "03", title: "AI explains and recommends", body: "The AI Risk Analyst reads the account facts and returns a diagnosis, the main risk factors and the next actions." },
];
export const glossary = [
  ["Gross revenue retention (GRR)", "The share of recurring revenue kept from existing customers over a period, excluding expansion. It measures how much revenue you lose."],
  ["Net revenue retention (NRR)", "Recurring revenue from existing customers after churn, contraction and expansion. Above 100 percent means the installed base grows on its own."],
  ["Health score", "A single number that summarizes how likely an account is to renew, built from usage, adoption and support signals."],
  ["ARR at risk", "The annual recurring revenue held by accounts whose health score falls in the at-risk tier."],
  ["Seat adoption", "Seats actively used divided by seats purchased. Low adoption is one of the earliest signs of future churn."],
  ["Churn", "Revenue or customers lost in a period because contracts were cancelled or not renewed."],
];
export const footerCols = [
  { title: "Platform", links: [["Account Health Engine", "/platform#health"], ["AI Risk Analyst", "/platform#analyst"], ["Revenue Exposure View", "/platform#exposure"], ["Renewal Register", "/platform#renewals"]] },
  { title: "Solutions", links: [["Protect recurring revenue", "/solutions#revenue"], ["Prioritize renewals", "/solutions#renewals"], ["Customer success operations", "/solutions#operations"], ["Executive reporting", "/solutions#leadership"]] },
  { title: "Company", links: [["Pricing", "/pricing"], ["Glossary", "/resources"], ["About", "/about"], ["Sign in", "/login"], ["Create account", "/signup"]] },
];
