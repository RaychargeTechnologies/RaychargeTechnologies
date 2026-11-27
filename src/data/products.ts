export type ProductFeature = {
  title: string;
  body: string;
};

export type Product = {
  id: string;
  name: string;
  industry: string;
  status: string;
  audience: string;
  summary: string;
  body: string;
  href: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  features: ProductFeature[];
};

export const catalog: Product[] = [
  {
    id: "agropulse",
    name: "AgroPulse",
    industry: "Agriculture",
    status: "Prototype",
    audience: "For farm and poultry owners",
    summary: "Track production cycles, feed and mortality in one place instead of exercise books.",
    body: "See how each batch on your farm is performing — feed consumption, egg collection, mortality rates, and production cost per bird.",
    href: "/products/agropulse",
    primary: { label: "Try AgroPulse", href: "/products/agropulse" },
    secondary: { label: "Discuss a farm system", href: "/contact" },
    features: [
      {
        title: "Batch-by-batch feed and medication logging",
        body: "Daily depletion records for commercial feeds and scheduled vaccination intervals.",
      },
      {
        title: "Mortality and production alerts",
        body: "Warnings when laying rate or weight gain drops below the breed benchmark.",
      },
      {
        title: "SMS and WhatsApp weekly summaries",
        body: "A short briefing for owners who are not on the farm every day.",
      },
    ],
  },
  {
    id: "wealthtrack",
    name: "WealthTrack",
    industry: "Finance",
    status: "Beta",
    audience: "For owners who want a clear picture of money",
    summary: "See where your money goes and build financial discipline that lasts past the first week.",
    body: "Know exactly where money goes, with transaction categories and a cashflow view you can act on.",
    href: "/products#wealthtrack",
    primary: { label: "Join the beta", href: "/contact#discovery" },
    secondary: { label: "Talk to engineering", href: "/contact" },
    features: [
      {
        title: "Bank accounts and cash-in-hand together",
        body: "Reconcile commercial accounts alongside petty cash in one view.",
      },
      {
        title: "Budget envelopes with threshold alerts",
        body: "Cap variable costs such as logistics and diesel before they erase the month.",
      },
      {
        title: "Reports your accountant can use",
        body: "Export a profit-and-loss and supporting records structured for a local audit.",
      },
    ],
  },
  {
    id: "insightplus",
    name: "InsightPlus",
    industry: "Education",
    status: "Prototype",
    audience: "For tutoring businesses and private schools",
    summary: "Turn tutoring session data into clear student reports, reviewed by a person before they’re sent.",
    body: "Turn tutoring sessions and assessments into progress reports that parents and students can actually read.",
    href: "/products#insightplus",
    primary: { label: "Explore InsightPlus", href: "/products#insightplus" },
    secondary: { label: "Request early access", href: "/contact" },
    features: [
      {
        title: "Session attendance and topic logs",
        body: "Tutors record pacing and attendance without a pile of chat threads.",
      },
      {
        title: "Student progress charts",
        body: "Show readiness across the subjects you already assess, before a person sends the report.",
      },
      {
        title: "Parent progress cards",
        body: "Generate a branded card for WhatsApp or PDF at the end of an evaluation cycle.",
      },
    ],
  },
];

export const productsPage = {
  title: "Ready-to-try tools, so you don't wait for a custom build.",
  body: "Operational software designed from real business workflows. Start with a product, or commission a system around the one you already run.",
  closing: {
    title: "Need something these don't cover? We build custom systems too.",
    body: "Mini-grids, multi-campus schools, and multi-site agribusiness get software shaped around the operation, not a generic template.",
  },
};

export const agropulsePage = {
  title: "Stop managing your farm from exercise books.",
  body: "AgroPulse replaces handwritten tallies and delayed chat updates with flock tracking, feed-conversion calculations, and batch profitability for poultry and livestock operations.",
  location: "Pen 3 and Pen 4 commercial unit · Bwari farm extension, Abuja FCT",
  problem: {
    title: "From fragmented paper tallies to a record you can trust",
    body: "Most poultry farms do not fail from lack of bird care. They fail because feed discrepancies, unrecorded mortality, and lost off-taker credits show up when it is already late.",
    notes: [
      "Pen mortality and bags fed, written once and then lost.",
      "Cash spent in town with no receipt in the book.",
      "Egg crates sold on credit with no phone record.",
      "The store says 50 bags. The count says 31.",
    ],
    outcomes: [
      "An alert when warehouse stock falls under five days.",
      "A mortality log the owner can see from another city.",
      "Bank transfers matched to invoices and aging balances.",
      "Every crate, bag, and bird recorded with a timestamp.",
    ],
  },
  pillars: {
    title: "Four pillars of farm accountability",
    body: "Configured for Nigerian poultry housing, from deep-litter broiler pens to multi-tier cage layers.",
    items: [
      {
        title: "Production cycles and flock batches",
        body: "Day-by-day age, breed benchmarks, and vaccination schedules so Newcastle, Gumboro, and similar risks are planned before symptoms.",
      },
      {
        title: "Feed tracking and inventory",
        body: "Feed is most of the cost. Daily bag consumption, feed conversion, and flags when bags go missing.",
      },
      {
        title: "Mortality and biosecurity",
        body: "A spike in one pen is flagged early, with a note the consulting vet can read.",
      },
      {
        title: "Eggs, crates, and off-takers",
        body: "Collection by grade, wholesale balances, and deposit evidence so book debts do not quietly eat margin.",
      },
    ],
  },
  stages: {
    title: "Progress from field to launch",
    body: "Features are tested with farm hands and supervisors before they spread.",
    items: [
      {
        title: "Functional prototype",
        body: "Field use with commercial partner farms in Kaduna, the Abuja corridor, and Oyo State.",
        points: ["Mortality and cull logs", "Feed intake and daily feed conversion", "A web dashboard for proprietors"],
      },
      {
        title: "Closed mobile beta",
        body: "A wider field test with an offline-first Android app for supervisors.",
        points: ["Offline phone and tablet app", "SMS daily summaries for owners", "Temperature and ventilation notes by pen"],
      },
      {
        title: "Public commercial launch",
        body: "A broader release with supplier connections and banking checks.",
        points: ["Bank payment verification", "Feed and day-old-chick supply records", "Exportable logs for agricultural credit"],
      },
    ],
  },
  offline: {
    title: "No signal in the pen is expected.",
    body: "When a supervisor logs records with no cell signal, AgroPulse keeps them on the device and syncs when 2G or 3G returns.",
  },
  form: {
    title: "Ready to see how AgroPulse fits your farm?",
    body: "Book a 30-minute walkthrough of the working prototype. We'll use a sample batch and talk through your pens and feed supply.",
    submit: "Schedule prototype walkthrough",
    successTitle: "Walkthrough request received",
    success: "The Abuja agriculture systems team will reach out on WhatsApp within four operational hours to confirm a time.",
    flockTypes: [
      "Commercial broilers (5,000+ birds)",
      "Commercial egg layers (caged or deep litter)",
      "Breeder or hatchery",
      "Mixed poultry and livestock",
    ],
  },
};
