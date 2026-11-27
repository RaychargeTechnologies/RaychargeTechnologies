export type TeamMember = {
  name: string;
  role: string;
  badge: string;
  quote: string;
  focus: string;
  image: {
    src: string;
    alt: string;
    frame: string;
    fit: string;
  };
};

export const about = {
  eyebrow: "Who we are and why we build",
  title: "Your business isn’t the problem. The tools are.",
  body: "Most Nigerian businesses are strong where it counts: the people, the client trust, and the relentless daily grit. What lets them down is how operations are tracked—scattered across fraying paper ledgers, buried WhatsApp threads, and fragile spreadsheets that stall growth.",
  proof: [
    {
      label: "HQ presence",
      icon: "pin_drop",
      title: "Abuja-based engineering team",
      body: "We sit with your managers in the FCT and nationwide, rather than handing the work to an offshore desk.",
    },
    {
      label: "Architectural standard",
      icon: "signal_cellular_connected_no_internet_4_bar",
      title: "Built for real infrastructure",
      body: "Engineered for network throttling, grid cuts, generator cutovers, and offline cache consistency.",
    },
    {
      label: "Delivery ethos",
      icon: "handshake",
      title: "Zero foreign buzzwords",
      body: "Practical software that desk clerks and farm managers can pick up within ten minutes.",
    },
  ],
  principles: {
    eyebrow: "Practical discovery",
    title: "We take time to understand your problem before we build anything.",
    body: "Before servers or wireframes, RayCharge steps into your operational environment.",
    items: [
      {
        icon: "search_check",
        title: "Start with your problem",
        body: "We inspect physical registers, WhatsApp workflows, handwritten receipts, and inventory sheets before drafting architecture. Software should adapt to the business.",
        note: "On-ground workflow audits",
      },
      {
        icon: "event_available",
        title: "Clear commitments and dates",
        body: "Honest timelines and milestone delivery. You get usable, tested software on dates we agree before work starts.",
        note: "Predictable sprint deadlines",
      },
      {
        icon: "bolt",
        title: "Build for how business really runs here",
        body: "Offline-first sync, small payloads, and systems that keep a record when power or the network drops.",
        note: "Ready for local infrastructure",
      },
    ],
  },
  team: {
    eyebrow: "Leadership and engineering",
    title: "The engineers and builders behind RayCharge",
    body: "The Abuja team turns messy operational records into dependable software.",
    location: "Abuja technology foundry, Nigeria",
  },
  cadence: {
    icon: "hub",
    title: "Our engineering cadence",
    body: "We test on real Tecno, Samsung, and low-spec Android devices over fluctuating 3G and 4G lines. If it works through rainstorms and power dips, it works anywhere.",
    points: ["On-premise or hybrid data isolation", "Direct WhatsApp support from the engineering desk"],
  },
  closing: {
    eyebrow: "Direct access",
    title: "Ready to fix your operational bottlenecks?",
    body: "Have an open conversation with an Abuja systems engineer. We review your current files, registers, and operations before proposing work.",
    note: "Typical engineer response time: within 2 hours during FCT business days",
  },
};

export const team: TeamMember[] = [
  {
    name: "Muhammad Imran",
    role: "Chief Executive Officer",
    badge: "CEO · Co-founder",
    quote: "Spends his weeks listening to farm managers and school proprietors to map their real-world bottlenecks before code is written.",
    focus: "Field Operations & Strategy",
    image: {
      src: "/assets/Muhammad%20Imran.png",
      alt: "Muhammad Imran, Chief Executive Officer",
      frame: "bg-[#6f6c68]",
      fit: "object-cover object-[center_18%]",
    },
  },
  {
    name: "Ogunwole Olusegun James",
    role: "Chief Technology Officer",
    badge: "CTO · Engineering",
    quote: "Architects dependable, offline-first backend engines that keep working when the network does not.",
    focus: "Offline-First Architectures",
    image: {
      src: "/assets/Olusegun%20Oguwole%20James.png",
      alt: "Ogunwole Olusegun James, Chief Technology Officer",
      frame: "bg-[#c4bdc6]",
      fit: "object-cover object-[center_22%]",
    },
  },
  {
    name: "Hamza Abdulhafeez",
    role: "Chief Operating Officer",
    badge: "COO · Operations",
    quote: "Ensures every client rollout stays on schedule and that staff on the ground are properly trained.",
    focus: "Client Delivery & Training",
    image: {
      src: "/assets/Hamza%20Abdulhafeez.png",
      alt: "Hamza Abdulhafeez, Chief Operating Officer",
      frame: "bg-[#2f4a45]",
      fit: "object-cover object-center",
    },
  },
  {
    name: "Muhammad Ibrahim",
    role: "Lead Software Engineer",
    badge: "Engineering Lead",
    quote: "Leads the engineers who build each system, sets the technical standard, and owns the software from design through release.",
    focus: "Engineering Leadership",
    image: {
      src: "/assets/Muhammad%20Ibrahim.png",
      alt: "Muhammad Ibrahim, Lead Software Engineer",
      frame: "bg-[#e7e5e2]",
      fit: "object-contain object-bottom",
    },
  },
  {
    name: "Rofiat Folorunso",
    role: "UI/UX Designer & Social Media",
    badge: "Product Design",
    quote: "Designs simple interfaces so desk staff and field supervisors can work without confusion.",
    focus: "Human Usability & Simplicity",
    image: {
      src: "/assets/Rofiat.png",
      alt: "Rofiat Folorunso, UI/UX Designer",
      frame: "bg-[#e9ac6f]",
      fit: "object-cover object-[center_22%]",
    },
  },
];
