// Single source of truth for copy used by the React components.
// Mirrors CONTENT.md. Facts come from Abdulkafid_Okeji_CV.docx.

export const profile = {
  name: "Abdulkafid Ibrahim Okeji",
  shortName: "Abdulkafid Okeji",
  brand: "AKO.",
  label: "The First Line",
  role: "Customer Support & Call Handling Specialist",
  discipline: "Helpdesk & Inbound Support",
  email: "kafeedos@gmail.com",
  phoneLocal: "0903 294 0861",
  phoneIntl: "+234 903 294 0861",
  phoneHref: "tel:+2349032940861",
  location: "Abuja, Nigeria",
  timezone: "WAT (UTC+1)",
  cvHref: "/assets/Abdulkafid_Okeji_CV.docx",
};

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "The Specialist", href: "#about" },
  { label: "The Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Field Notes", href: "#notes" },
  { label: "Contact", href: "#contact" },
];

export const heroTiles = [
  { src: "/assets/art/tile-01.svg", alt: "" },
  { src: "/assets/art/tile-02.svg", alt: "" },
  { src: "/assets/art/tile-03.svg", alt: "" },
  { src: "/assets/art/tile-04.svg", alt: "" },
  { src: "/assets/art/tile-05.svg", alt: "" },
  { src: "/assets/art/tile-06.svg", alt: "" },
  { src: "/assets/art/tile-07.svg", alt: "" },
  { src: "/assets/art/tile-08.svg", alt: "" },
  { src: "/assets/art/tile-09.svg", alt: "" },
  { src: "/assets/art/tile-10.svg", alt: "" },
  { src: "/assets/art/tile-11.svg", alt: "" },
  { src: "/assets/art/tile-12.svg", alt: "" },
];

export const cases = [
  {
    id: "hotline",
    tag: "INBOUND · HOTLINE",
    file: "CASE FILE 01",
    title: "THE HOTLINE",
    org: "NNPC Limited",
    orgLong: "NNPC Limited — NSL Division, Abuja",
    role: "IT Support Officer",
    dates: "2023–2024",
    art: "/assets/art/case-hotline.svg",
    alt: "Illustration of a support specialist in a headset surrounded by call rings, a phone badge, a ticket and a chat bubble.",
    blurb:
      "Managed the IT hotline for 40+ staff and logged 100+ incidents from first contact to closure.",
    summary:
      "The IT hotline for 40+ staff across departments: answering inbound calls, troubleshooting remotely, and logging and tracking 100+ incidents from ticket creation through escalation and closure.",
    bullets: [
      "Managed the IT hotline, taking inbound calls and giving phone-based and remote troubleshooting for hardware, software and connectivity problems.",
      "Delivered first-line helpdesk support to 40+ staff across departments, resolving Windows OS, hardware and software incidents quickly.",
      "Logged and tracked 100+ IT incidents from ticket creation through timely escalation and closure.",
      "Monitored LAN connectivity and carried out routine workstation maintenance and updates, contributing to measurably reduced downtime.",
      "Set up meeting rooms, AV and teleconferencing equipment for high-level departmental presentations.",
      "Handled laptop setup, peripheral configuration and user onboarding for new staff.",
    ],
    skills: [
      "Inbound call handling",
      "Remote troubleshooting",
      "Ticketing & documentation",
      "Escalation & follow-up",
      "Windows 10/11",
      "LAN, Wi-Fi & peripherals",
      "End-user onboarding",
    ],
  },
  {
    id: "rollout",
    tag: "DEPLOYMENT · ONBOARDING",
    file: "CASE FILE 02",
    title: "THE ROLLOUT",
    org: "University of Abuja Teaching Hospital",
    orgLong: "University of Abuja Teaching Hospital, Abuja",
    role: "ICT Support Officer (NYSC)",
    dates: "2022–2023",
    art: "/assets/art/case-rollout.svg",
    alt: "Illustration of a central helpdesk hub connected by dotted lines to three configured workstation cards, each with a check mark.",
    blurb:
      "Deployed and configured 30+ computer systems across hospital departments in an always-on clinical environment.",
    summary:
      "Inbound support and device deployment in a high-pressure, always-on healthcare setting — 30+ computer systems configured and handed over ready for clinical and administrative work.",
    bullets: [
      "Handled inbound hotline calls and remote troubleshooting requests from clinical and administrative staff, resolving hardware, software and peripheral issues in a high-pressure, always-on healthcare setting.",
      "Deployed and configured 30+ computer systems across hospital departments, ready for clinical and administrative use.",
      "Maintained stable network connectivity across assigned units, tracking and resolving IT incidents to support continuous operations.",
    ],
    skills: [
      "Inbound support",
      "Remote troubleshooting",
      "Device deployment & setup",
      "Network connectivity",
      "Incident tracking",
    ],
  },
  {
    id: "escalation",
    tag: "ESCALATION · SERVICE RECOVERY",
    file: "CASE FILE 03",
    title: "THE ESCALATION",
    org: "Fabricscue",
    orgLong: "Fabricscue — Fabric Wholesale & Retail, Multiple Branches",
    role: "Manager",
    dates: "2+ years",
    art: "/assets/art/case-escalation.svg",
    alt: "Illustration of a specialist at the centre of a network, linked to storefront, chat, alert and check bubbles.",
    blurb:
      "The point of escalation for customer and staff issues across multiple wholesale and retail branches.",
    summary:
      "Leading branch staff and day-to-day operations across a multi-branch wholesale and retail business, and acting as the point of escalation when customers or staff need a decision.",
    bullets: [
      "Lead and coordinate branch staff and day-to-day operations across a multi-branch wholesale and retail business.",
      "Act as the point of escalation for customer and staff issues, keeping service standards consistent across branches.",
    ],
    skills: [
      "Escalation management",
      "Team coordination",
      "Customer service standards",
      "Multi-site operations",
    ],
  },
];

export const wideCards = [
  {
    id: "open",
    eyebrow: "STATUS",
    title: "OPEN TO WORK",
    body: "Available for helpdesk, inbound support and customer care roles — remote or on-site in Abuja. First-class IT graduate, calm under pressure, ready to pick up.",
    cta: { label: "Hire Me", href: "#contact" },
    art: "/assets/art/wide-open.svg",
    alt: "Illustration of a confident support specialist holding a laptop in front of a vivid sunrise city skyline.",
    side: "left",
    accent: "#ffd166",
  },
  {
    id: "curious",
    eyebrow: "AFTER THE CALL",
    title: "STILL CURIOUS",
    body: "When the queue clears, I'm usually taking notes on what made a tough call work: the pause before answering, the ticket note the next agent can actually use, and the follow-up that closes the loop.",
    cta: { label: "Read field notes", href: "#notes" },
    art: "/assets/art/wide-afterhours.svg",
    alt: "Illustration of a specialist working at a night desk with a laptop, lamp, mug and a crescent moon outside the window.",
    side: "right",
    accent: "#ff8ec7",
  },
  {
    id: "papertrail",
    eyebrow: "CASE FILE · NNPC LIMITED",
    title: "THE 100-TICKET PAPER TRAIL",
    body: "At NNPC Limited I tracked 100+ IT incidents from ticket creation to closure while supporting 40+ staff. The system was simple: log it properly, escalate early, follow up until it's done.",
    cta: { label: "Open the case file", caseId: "hotline" },
    art: "/assets/art/wide-casefile.svg",
    alt: "Illustration of a specialist beside a wall of colour-coded ticket cards, with a large check badge overhead.",
    side: "left",
    accent: "#ff8ec7",
  },
  {
    id: "explainer",
    eyebrow: "OFF THE CLOCK",
    title: "THE EXPLAINER",
    body: 'Before the headset, I taught computer literacy at NIIT to 25+ students a session. I still like the moment someone stops saying "I don\'t get it" and starts showing the next person how.',
    cta: { label: "See the track record", href: "#experience" },
    art: "/assets/art/wide-offclock.svg",
    alt: "Illustration of a specialist reading an open book beside a workshop board showing a headset, a screen and check marks linked together.",
    side: "right",
    accent: "#3fd9ff",
  },
];

export const stats = [
  { value: "4+", label: "years in support & operations", tone: "pink" },
  { value: "100+", label: "IT incidents logged & tracked at NNPC", tone: "yellow" },
  { value: "40+", label: "staff supported across departments", tone: "cyan" },
  { value: "30+", label: "systems deployed at UATH", tone: "pink" },
];

export const roles = [
  {
    id: "novalith",
    company: "Novalith Marketing",
    role: "Digital Systems Associate",
    meta: "Remote",
    dates: "2025–Present",
    defaultOpen: true,
    bullets: [
      "Provide first-line support to cross-functional teams through calls, chat and email, keeping client campaigns running without interruption.",
      "Troubleshoot user-reported hardware, software and connectivity issues, logging each incident and following it through to resolution.",
      "Maintain structured digital asset systems and technical documentation to support organised project delivery.",
    ],
  },
  {
    id: "fabricscue",
    company: "Fabricscue",
    role: "Manager",
    meta: "Fabric wholesale & retail, multiple branches",
    dates: "2+ years",
    defaultOpen: false,
    bullets: [
      "Lead and coordinate branch staff and day-to-day operations across a multi-branch wholesale and retail business.",
      "Act as the point of escalation for customer and staff issues, keeping service standards consistent across branches.",
    ],
  },
  {
    id: "nnpc",
    company: "NNPC Limited — NSL Division",
    role: "IT Support Officer",
    meta: "Abuja",
    dates: "2023–2024",
    defaultOpen: true,
    bullets: [
      "Managed the IT hotline, taking inbound calls and giving phone-based and remote troubleshooting to staff with hardware, software and connectivity problems.",
      "Delivered first-line helpdesk support to 40+ staff across departments, resolving Windows OS, hardware and software incidents quickly.",
      "Logged and tracked 100+ IT incidents from ticket creation through timely escalation and closure.",
      "Monitored LAN connectivity and carried out routine workstation maintenance and updates, contributing to measurably reduced downtime.",
      "Set up meeting rooms, AV and teleconferencing equipment for high-level departmental presentations.",
      "Handled laptop setup, peripheral configuration and user onboarding for new staff.",
    ],
  },
  {
    id: "uath",
    company: "University of Abuja Teaching Hospital",
    role: "ICT Support Officer (NYSC)",
    meta: "Abuja",
    dates: "2022–2023",
    defaultOpen: false,
    bullets: [
      "Handled inbound hotline calls and remote troubleshooting requests from clinical and administrative staff, resolving hardware, software and peripheral issues in a high-pressure, always-on healthcare setting.",
      "Deployed and configured 30+ computer systems across hospital departments, ready for clinical and administrative use.",
      "Maintained stable network connectivity across assigned units, tracking and resolving IT incidents to support continuous operations.",
    ],
  },
  {
    id: "zatras",
    company: "Zatras Oil & Gas Nigeria Ltd",
    role: "Tech Support Intern",
    meta: "Abuja",
    dates: "2018",
    defaultOpen: false,
    bullets: [
      "Diagnosed and resolved Windows OS and application issues and carried out preventive maintenance on workstations.",
      "Assisted with hardware installations, peripheral configuration and network troubleshooting; kept issue logs to improve response tracking and follow-up.",
    ],
  },
  {
    id: "chrisanbeth",
    company: "Chrisanbeth Investment Ltd",
    role: "Assistant Communications Manager",
    meta: "Abuja",
    dates: "2017",
    defaultOpen: false,
    bullets: [
      "Supported digital communication systems and coordinated with technical teams to resolve IT-related issues, improving operational coordination within 3 months.",
    ],
  },
  {
    id: "niit",
    company: "NIIT",
    role: "Computer Instructor",
    meta: "Kaduna",
    dates: "2016",
    defaultOpen: false,
    bullets: [
      "Delivered computer literacy training to 25+ students per session, covering Microsoft Office, basic networking and system fundamentals, with hands-on guidance in lab sessions.",
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. Information Technology (First Class Honours)",
    school: "IBLT University Togo",
    year: "2021",
  },
  {
    degree: "Professional Diploma in Software Engineering",
    school: "NIIT, Kaduna",
    year: "2017",
  },
];

export const competencies = [
  "Inbound Call Handling & First-Call Resolution",
  "Remote & Phone-Based Troubleshooting",
  "Active Listening & De-escalation",
  "Clear Verbal & Written Communication",
  "Ticketing, Call Logging & Documentation",
  "Multitasking in High-Pressure Environments",
  "Escalation & Follow-Up Management",
  "Windows 10/11 & Microsoft Office 365 Support",
  "End-User Device Setup & Onboarding",
  "LAN, Wi-Fi & Peripheral Troubleshooting",
];

export const notes = [
  {
    id: "first-contact",
    tag: "FIRST CONTACT",
    title: "First contact is a promise",
    read: "3 min read",
    excerpt:
      "What the first thirty seconds of a call decide — and why picking up is the easy part.",
    cover: "phone",
    paragraphs: [
      "The phone rings and someone is already having a worse day than they planned. On an IT hotline, the first thirty seconds tell the caller whether they are going to be passed around or looked after.",
      "At NNPC Limited and the University of Abuja Teaching Hospital, I took inbound calls from staff who needed their machines back so they could get back to patients, meetings or deadlines. The technical fix mattered, but the first thing I had to establish was simple: I've got this, and here's what happens next.",
      "That meant giving my name, repeating the problem back in one sentence, and asking the one question that narrowed it fastest. It also meant never pretending to know something I didn't. \"Let me check and come back to you by 11\" is a better promise than a guess.",
      "First-contact resolution is the goal, but the promise starts before the fix. Pick up. Own it. Say what happens next.",
    ],
  },
  {
    id: "calm",
    tag: "DE-ESCALATION",
    title: "Calm is a process",
    read: "3 min read",
    excerpt:
      "De-escalation isn't a personality trait. It's a sequence you can practise.",
    cover: "calm",
    paragraphs: [
      "When someone is frustrated, they're rarely angry at the ticket itself. They're angry that the thing they need is broken, that the queue is long, or that they've had to explain it twice.",
      "On a busy support desk — or at a multi-branch retail business where I was the point of escalation — I learned to slow the first minute down. Let them finish. Name the issue back. Apologise for the impact without assigning blame. Then give one clear next step.",
      "I don't promise what I can't control. I promise what I can: I will log this now, try these steps with you, and update you by a certain time. If it needs escalation, I say who I'm handing it to and what they'll need.",
      "Calm is contagious. So is certainty. A process gives the caller both.",
    ],
  },
  {
    id: "next-person",
    tag: "DOCUMENTATION",
    title: "Write the note for the next person",
    read: "3 min read",
    excerpt: "A ticket isn't paperwork. It's the next agent's head start.",
    cover: "note",
    paragraphs: [
      "The test of a good ticket note is simple: could a colleague pick it up cold and understand what happened, what was tried, and what comes next?",
      "I logged and tracked 100+ IT incidents at NNPC Limited, and the habit carried into my current work at Novalith Marketing, where I maintain structured digital asset systems and technical documentation for cross-functional teams.",
      "Good notes are short but concrete: the user, device, exact error, when it started, what changed, what was tried, what fixed it or why it was escalated, and the next checkpoint. No \"user issue\" as a whole story.",
      "Documentation is how support stops being a series of rescues and becomes a system. It's also the most reliable way to keep a promise after the call ends.",
    ],
  },
];

export const noteCovers = {
  phone: "/assets/art/note-phone.svg",
  calm: "/assets/art/note-calm.svg",
  note: "/assets/art/note-note.svg",
};

export const shiftSteps = [
  {
    time: "00:00",
    title: "Pick up and make it human",
    caller:
      "My laptop won't connect to the office Wi-Fi and I have a presentation in 20 minutes.",
    action:
      "I give my name and team, tell them I'm going to sort it out with them, and confirm the one thing that matters most: the presentation time. Then I ask for the device, the error and when it last worked.",
    ticket: {
      status: "Answered",
      priority: "High",
      stage: "LISTEN",
      note: "Staff member · laptop · no office Wi-Fi · presentation in 20 min.",
    },
  },
  {
    time: "00:40",
    title: "Triage before tools",
    caller: null,
    action:
      "I check the quickest likely causes first — Wi-Fi switched on, the right network, a VPN or sign-in prompt, a recent password change. With the deadline so close, I prioritise getting the presentation file accessible over diagnosing every network detail.",
    ticket: {
      status: "Triaging",
      priority: "High",
      stage: "CHECK",
      note: "Wi-Fi toggle, network name, VPN prompt and recent password change checked first.",
    },
  },
  {
    time: "02:10",
    title: "Fix, confirm, then document",
    caller: null,
    action:
      "We reconnect the laptop to the correct network and test sign-in. I stay on the line while they open the presentation, then log the ticket with the device, the error, the steps tried and the resolution.",
    ticket: {
      status: "Resolving",
      priority: "High",
      stage: "FIX",
      note: "Reconnected to correct network. Sign-in tested. Presentation opened on the call.",
    },
  },
  {
    time: "03:00",
    title: "Close the loop",
    caller: null,
    action:
      "If it isn't fixed at first contact, I tell the caller exactly what happens next, who owns it and when I'll follow up. I create the escalation with my notes attached, then update the ticket until it is closed.",
    ticket: {
      status: "Closed",
      priority: "Resolved",
      stage: "CLOSE",
      note: "Ticket logged with device, error, steps and resolution. Caller back to work.",
    },
  },
];
