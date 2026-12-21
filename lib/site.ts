export const products = [
  { slug: "core", name: "ChurnShield Core", tag: "Retention & expansion", body: "Health scores, risk alerts and playbooks for every account in one workspace." },
  { slug: "signal", name: "Signal AI", tag: "Early-warning engine", body: "Turns scattered customer activity into scored risk and a recommended next step." },
  { slug: "managed", name: "Managed Renewals", tag: "AI-native renewal service", body: "Specialists and agents who run renewal motions on your behalf." },
  { slug: "academy", name: "Academy", tag: "Customer education", body: "Courses, certifications and guides that make customers self-sufficient." },
  { slug: "guides", name: "In-App Guides", tag: "Product experience", body: "Tours, checklists and nudges that appear where customers actually work." },
  { slug: "community", name: "Community", tag: "Customer community hub", body: "A branded space where customers help each other and share what works." },
];
export const stages = [
  { id: "onboarding", name: "Onboarding", line: "Make kickoff feel like a continuation, not a restart.", detail: "Track setup milestones, flag stalled implementations and give new admins a guided path to first value." },
  { id: "adoption", name: "Adoption", line: "Catch stuck users before they go quiet.", detail: "See feature usage by account and role, then trigger help the moment adoption stalls." },
  { id: "engagement", name: "Engagement", line: "See who is leaning in and who is drifting.", detail: "Combine product, support and email signals into one engagement picture per customer." },
  { id: "learning", name: "Learning", line: "Close the gap between shipped and understood.", detail: "Recommend courses and guides based on what each person is trying to do." },
  { id: "renewal", name: "Renewal", line: "Spot the warning signs well before renewal day.", detail: "Forecast renewals, surface at-risk contracts early and assign the right playbook automatically." },
  { id: "expansion", name: "Expansion", line: "Find the growth already hiding in your base.", detail: "Identify accounts with rising usage and unmet needs, and hand reps a clear upsell brief." },
];
export const outcomes = [
  { stat: "3x", label: "faster time to first value", quote: "Guided onboarding took the guesswork out of week one. New admins now reach a working setup without a call.", who: "Maya Collins", role: "Head of Customer Success, sample customer" },
  { stat: "12pp", label: "lift in onboarding completion", quote: "Our small team now supports far more accounts because the right nudge reaches each user automatically.", who: "Daniel Okafor", role: "VP Customer Experience, sample customer" },
  { stat: "9%", label: "higher gross revenue retention", quote: "Risk shows up weeks earlier, so we are saving accounts instead of writing post-mortems.", who: "Priya Raman", role: "Chief Customer Officer, sample customer" },
];
export const footerCols = [
  { title: "Platform", links: [["Churn Platform", "/platform"], ["ChurnShield Core", "/platform#core"], ["Signal AI", "/platform#signal"], ["Managed Renewals", "/platform#managed"], ["Academy", "/platform#academy"], ["In-App Guides", "/platform#guides"], ["Community", "/platform#community"], ["Pricing", "/pricing"]] },
  { title: "Solutions", links: [["Onboarding", "/solutions#onboarding"], ["Adoption", "/solutions#adoption"], ["Engagement", "/solutions#engagement"], ["Learning", "/solutions#learning"], ["Renewal", "/solutions#renewal"], ["Expansion", "/solutions#expansion"]] },
  { title: "Resources", links: [["Resource library", "/resources"], ["Customer stories", "/resources#stories"], ["Guides", "/resources#guides"], ["Glossary", "/resources#glossary"], ["Blog", "/resources#blog"], ["Webinars", "/resources#events"]] },
  { title: "Company", links: [["About us", "/about"], ["Contact", "/contact"], ["Careers", "/about#careers"], ["Sign in", "/login"]] },
];
