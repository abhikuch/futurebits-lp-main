import { buildCalUrl } from "@/lib/cal";
import { ROUTES } from "@/config/site";
import { TESTIMONIAL_COPY } from "@/content/testimonials";

const CAL_AI = "https://cal.com/futurebits/ai?duration=30";

const CAL_DESIGN = "https://cal.com/futurebits/design?duration=30";

export const HOME_CAL = {
  hero: buildCalUrl(CAL_AI, { medium: "cta", campaign: "home-hero" }),
  close: buildCalUrl(CAL_AI, { medium: "cta", campaign: "home-close" }),
};

export const HOME_HERO = {
  kicker: "AI in production · UAE and the Gulf",
  title: ["Get your AI", "out of the pilot", "and into production."],
  lede: "We take one workflow, such as support triage or document intake, and ship it into daily operations with tests, a review queue, and a team that keeps it running.",
  primaryCta: "Book a call",
  secondaryCta: "See fixed-scope offers",
  proof: [
    { value: "20+", label: "AI systems in production" },
    { value: "30+", label: "Trading systems live" },
    { value: "12+", label: "Engagements run end to end" },
    { value: "2023", label: "Founded" },
  ],
};

export const HOME_OFFERS = {
  kicker: "Fixed-scope offers",
  title: "Start with one piece of work you can price today.",
  lede: "Each offer has a fixed fee, a fixed timeline, and a written list of what you receive. We agree the fee on the first call, before any work starts.",
  priceNote: "Fixed fee, agreed before work starts",
  items: [
    {
      id: "workflow-sprint",
      tag: "Most requested",
      name: "AI Workflow Sprint",
      duration: "2 to 3 weeks",
      summary: "One manual workflow moved into software and running on real inputs.",
      examples: "Support triage, document extraction, WhatsApp intake, report preparation.",
      receives: ["Workflow map with exception paths", "Test set built from your real inputs", "Live automation with a human review queue", "Logs, rollback, and a runbook for your team"],
      cta: buildCalUrl(CAL_AI, { medium: "cta", campaign: "home-offer", content: "workflow-sprint" }),
    },
    {
      id: "pilot-review",
      tag: "For teams with a pilot",
      name: "Pilot to Production Review",
      duration: "5 days",
      summary: "An audit of an AI pilot that works in a demo but is not trusted with live work.",
      examples: "Chatbots, retrieval assistants, agent prototypes, internal copilots.",
      receives: ["Accuracy check against your own cases", "Cost per run and where it grows", "Security and data handling review", "A go or no-go plan with the next release scoped"],
      cta: buildCalUrl(CAL_AI, { medium: "cta", campaign: "home-offer", content: "pilot-review" }),
    },
    {
      id: "ux-audit",
      tag: "For product teams",
      name: "UX Audit",
      duration: "5 days",
      summary: "One critical product journey reviewed, with every fix ranked by impact.",
      examples: "Onboarding, checkout, booking, upgrade, or activation flows.",
      receives: ["Annotated journey with drop-off points", "Fixes ranked by impact and effort", "Prototype of the top fix", "Option to have us build it in your repo"],
      cta: buildCalUrl(CAL_DESIGN, { medium: "cta", campaign: "home-offer", content: "ux-audit" }),
    },
  ],
  marketsNote: { text: "Running a trading system? Ask for a Trading System Health Check covering latency, failure modes, and broker API risk.", label: "See Markets", href: ROUTES.markets.path },
};

export const HOME_WORK = {
  kicker: "Selected work",
  title: "Products we have built.",
  lede: "Live products across AI, consumer apps, and investment platforms. Visit any of them to see the work as their customers do.",
  items: [
    { id: "raspond", name: "Raspond", href: "https://raspond.com", area: "AI product", summary: "RFP response software for bid and proposal teams. It runs the full bid lifecycle in one place, and its AI drafts answers from the team's approved library instead of the open web." },
    { id: "knowyourpms", name: "Know Your PMS", href: "https://knowyourpms.com", area: "Markets data", summary: "Independent research on SEBI-registered Portfolio Management Services in India, with a screener, leaderboards, side-by-side comparison, and monthly reports built from SEBI filings." },
    { id: "nella", name: "nella", href: "https://mynella.app", area: "Consumer app", summary: "A beauty intelligence app that tracks treatments, products, and costs, orders morning and evening routines with product-conflict checks, and guides day-by-day aftercare." },
    { id: "clearmind", name: "Clearmind", href: "https://iamclearmind.com", area: "Investment firm", summary: "The site for a Pune-based, SEBI-registered portfolio manager and research analyst, presenting four investment strategies to around 200 investing families." },
    { id: "secondstreet", name: "Second Street", href: "https://secondstreet.fund", area: "Global fund", summary: "A Mauritius-based fund running systematic portfolios across India, the US, and global markets for accredited investors." },
  ],
};

export const HOME_PROOF = {
  kicker: "From the people we work with",
  title: "Teams come back because the work keeps running.",
  authors: ["Khushbu Chopda", "Vinod Bombale", "Ajay Menon", "Gopesh Mittal", "Pratik Ghosh"],
};

/** Testimonials featured on the homepage, in display order. */
export function getHomeQuotes(source = TESTIMONIAL_COPY) {
  return HOME_PROOF.authors.map((author) => {
    const item = source.find((entry) => entry.author === author);
    if (!item) throw new Error(`Missing testimonial for ${author}`);
    return item;
  });
}

export const HOME_TRACKS_INTRO = {
  kicker: "Beyond the first offer",
  title: "The same team designs, builds, and runs the rest.",
  lede: "Most engagements start with one offer and grow into a longer build. These are the three areas we take on.",
  buildLink: { text: "Need a web service or internal tool built from scratch?", label: "See software builds", href: "/services/build" },
};

export const HOME_TRACKS = [
  {
    id: "ai", index: "01", href: ROUTES.ai.path, enterLabel: "Explore AI", kicker: "AI + workflow automation",
    title: "Move a manual workflow into software.",
    lede: "For product and operations teams dealing with recurring work such as ticket triage, document lookup, or report preparation. We map real inputs and exceptions before choosing retrieval, rules, or an agent.",
    painfulState: "People copy answers between tools, sort queues by hand, and check every result because the existing demo cannot be trusted with live work.",
    scopeNote: "Autonomous agents are reserved for workflows where simpler automation cannot handle the decisions involved.",
    artifacts: ["Workflow map with exception paths", "Test set made from real inputs", "Retrieval or automation service", "Review queue, logs, and rollback controls"],
    milestone: "One defined workflow handles real inputs and sends uncertain cases to a person.",
  },
  {
    id: "design", index: "02", href: ROUTES.design.path, enterLabel: "Explore Design", kicker: "Product design + frontend",
    title: "Fix a critical product journey.",
    lede: "For founders and product leads who can point to friction in onboarding, activation, checkout, or upgrades. We trace where users stall, prototype the selected flow, and implement it in the product.",
    painfulState: "Users hesitate, abandon the flow, or contact support. Screen-by-screen polish has not fixed the journey.",
    scopeNote: "A full redesign only makes sense when the evidence points beyond the critical path.",
    artifacts: ["Annotated journey map", "Prototype for the selected flow", "Component states and interaction rules", "Frontend code with event instrumentation"],
    milestone: "The selected flow works in your repo, with its key event instrumented.",
  },
  {
    id: "markets", index: "03", href: ROUTES.markets.path, enterLabel: "Explore Markets", kicker: "Market infrastructure",
    title: "Turn a strategy into controlled execution.",
    lede: "For trading teams that need to test and operate a strategy beyond a research notebook. We build costed backtests, execution engines, operator controls, and monitoring.",
    painfulState: "Fill assumptions are generous, paper and live behavior disagree, or risk controls live in one person’s head.",
    scopeNote: "Capital management and return promises stay outside the engagement. Fees, slippage, latency, and failure states stay in the specification.",
    artifacts: ["Event-driven, costed backtest", "Paper and shadow deployment", "Risk limits and kill switch", "Monitoring and operator runbook"],
    milestone: "The strategy is tested against explicit fees, slippage, latency, and bad data.",
  },
];

export const HOME_BELIEFS = {
  kicker: "How work gets shipped",
  title: "From scope to production.",
  lede: "You work with the people doing the design and writing the code. Decisions and working versions remain visible throughout the project.",
  items: [
    { index: "01", title: "Scope you can approve", body: "The first release, its boundaries, and acceptance checks are written down before the build expands." },
    { index: "02", title: "Changes in your repo", body: "Code and design decisions live where your team can review them during the project." },
    { index: "03", title: "Working reviews", body: "Reviews use the actual interface, service response, or automation run instead of a status percentage." },
    { index: "04", title: "We stay to run it", body: "AI systems drift as models, prompts, and inputs change. After launch we can monitor, re-test, and improve the system every month, with a runbook your team can use without us." },
  ],
};

export const HOME_FIT = {
  kicker: "Useful when",
  fit: { title: "The work has a real starting point", items: ["A user journey or workflow can be shown as it works today.", "Someone on your team can make scope decisions.", "We can review the relevant repo, data, or real inputs."] },
  notFit: { title: "A different partner is better when", items: ["The main deliverable is a strategy deck.", "The brief must keep every item in a long feature list.", "The project depends on guaranteed trading or business results."] },
};

export const HOME_CLOSE = {
  kicker: "Bring us the current version",
  title: "Which workflow should go live next?",
  lede: "Use a 30-minute call to show us the pilot, workflow, or product journey and the problem around it. You leave with the offer that fits, its timeline, and a fixed fee.",
  phoneNote: "Bring the current flow or workflow and any constraints that matter.",
};

export const HOME_FAQ = {
  kicker: "Questions buyers ask",
  title: "Before you book a call.",
  items: [
    {
      q: "How much does it cost?",
      a: "Each offer has a fixed fee, agreed in writing before work starts. The fee depends on the workflow, the systems it touches, and the data involved, so we quote after a 30-minute call rather than publish a rate card. The fee does not change unless you change the scope.",
    },
    {
      q: "How long does it take?",
      a: "The Pilot to Production Review and the UX Audit take 5 working days. An AI Workflow Sprint takes 2 to 3 weeks to put one workflow into daily use. Larger builds are split into releases, each with its own scope and acceptance checks.",
    },
    {
      q: "Why do AI pilots stall before production?",
      a: "Usually not because of the model. Pilots stall when nobody owns the workflow, the inputs in production are messier than the demo data, there is no way to check whether answers are right, or IT and compliance were not involved early. The Pilot to Production Review names which of these is blocking you and what it takes to fix it.",
    },
    {
      q: "How do you handle data under the UAE PDPL?",
      a: "We agree where data is stored and processed before the build starts, keep it in your cloud account or region where the law or your policy requires it, and give PDPL questions a written answer your compliance team can review. Saudi PDPL and other GCC rules are handled separately, because they are not the same law.",
    },
    {
      q: "Which AI models do you use?",
      a: "The one your IT team has already approved, including Azure OpenAI if that is your requirement. We choose the model per workflow, and every system has evals, logging, cost controls, and a written fallback if a provider fails.",
    },
    {
      q: "What happens after launch?",
      a: "You get a runbook your team can use without us. Because AI systems drift as models, prompts, and inputs change, we can also stay on monthly to monitor, re-test, and improve the system.",
    },
  ],
};
