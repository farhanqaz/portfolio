// Single source of truth for all site content.
// Edit this file to update the portfolio. No other file needs changing for copy.

export type LinkItem = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  tags: string[];
  highlights: string[];
  live?: string;
  repo: string;
  stars?: number;
  context?: string;
};

export type ExperienceEntry = {
  role: string;
  company: string;
  kind?: string;
  period?: string;
  location?: string;
  summary?: string;
};

export type EducationEntry = {
  institution: string;
  program: string;
  programEn: string;
  degree: string;
  period: string;
  status?: string;
  coursework?: string[];
  current?: boolean;
};

export type Certification = { title: string; issuer?: string };

export type SkillGroup = { label: string; blurb: string; skills: string[] };

export const site = {
  name: "Muhammad Farhan Hidayat",
  monogram: "MF",
  handle: "farhanqaz",
  wordmark: "Farhan\u00ae",
  role: "Web3 Enthusiast & On-chain Builder",
  location: "Magelang Tengah, Jawa Tengah",
  greeting: "Hello!",
  pitch:
    "A self-taught developer working across web3 and cybersecurity, turning on-chain ideas into products people can verify.",
  availability: "Open to internships & collabs",
  email: "farhanhidayatqaz@gmail.com",
  links: {
    github: "https://github.com/farhanqaz",
    linkedin:
      "https://www.linkedin.com/in/muhammad-farhan-hidayat-25a09026b/",
  },
} as const;

export const navLinks: LinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Background", href: "#background" },
];

export const tools = [
  "TypeScript",
  "Rust",
  "Next.js",
  "Soroban",
  "Solana",
  "Tailwind",
  "Git",
];

export const stats = [
  { value: "11", label: "Public repos" },
  { value: "5", label: "Live apps" },
  { value: "5", label: "Languages" },
];

export const aboutStatement = {
  lead: "I work across web3 and cybersecurity.",
  tail: "Building on-chain products on several chains, with a security background that shapes how contracts, keys and risk are handled.",
};

export const aboutParagraphs: string[] = [
  "Self-taught developer, studying cybersecurity formally. I learn by shipping: bootcamps, hackathons, and tools people actually use across web3 and security work.",
  "On the security side I work with network observation, traffic analysis and the attacker playbook, then apply that lens to the contracts and wallet flows I build.",
  "I study Cybersecurity Engineering (Bachelor of Applied Science) at Politeknik Artificial Intelligence Budi Mulia Dua, after a Software Engineering diploma at SMK Muhammadiyah 1 Muntilan.",
];

export const focusPoints = [
  "Rules enforced on-chain, not by a middleman",
  "Keys never leave the user wallet",
  "Security studied and practiced",
];

export const heroTags = ["Soroban", "Solana", "Security"];

export const heroMeta = {
  kicker: "Cybersecurity / Web3 / On-chain",
  intro: "Hi there, I'm",
  firstName: "Muhammad Farhan",
  lastName: "Hidayat",
  roles: ["Web3 Enthusiast", "On-chain Builder", "Security Student"],
  tagline:
    "Building on-chain products. Studying security. Shipping in public.",
  target: "Open to internships & collabs",
};

export const projects: Project[] = [
  {
    slug: "grip-memecoin",
    name: "GRIP",
    tagline: "Memecoin on NEAR whose supply follows how much of its float the community keeps locked",
    tags: ["NEAR", "Rust", "NEP-141", "Python"],
    highlights: [
      "Supply is a rule, not a developer decision: lock 60% or more of live float and the token mints 1% pro-rata to lockers; drop to 35% or less and 2% burns out of the reserve.",
      "Grip is measured against live float (supply minus reserve), so the community controls the metric instead of being capped by unownable supply.",
      "Locks expire at their own deadline and rewards pay out unlocked, so grip has to be renewed and a reward never inflates the principal that earned it.",
      "No owner mint, no pause, no setters, no upgrade path; tick() is permissionless so an epoch can be evaluated by anyone.",
    ],
    live: "https://farhanqaz.github.io/grip-memecoin/",
    repo: "https://github.com/farhanqaz/grip-memecoin",
    context:
      "NEAR Hackathon, memecoins track · testnet contract grip599cb0.grip-21a10e2e.testnet",
  },
  {
    slug: "roundchain",
    name: "RoundChain",
    tagline: "Trustless arisan (ROSCA) on Stellar Soroban, APAC hackathon MVP",
    tags: ["Stellar", "Soroban", "Rust", "TypeScript"],
    highlights: [
      "Collateral escrow in USDC locked at join; payout order drawn by a Fisher–Yates shuffle on the Soroban PRNG.",
      "Auto-start when a circle fills, permissionless slashing on missed contributions, on-chain trust score gating entry.",
      "Platform fee configurable (default 1%, max 5%) and readable on-chain via get_fee_config.",
    ],
    live: "https://round-chain.vercel.app",
    repo: "https://github.com/farhanqaz/RoundChain",
    stars: 1,
    context:
      "APAC Stellar Hackathon (Rise In × Stellar Development Foundation), Local Finance & Real World Access track",
  },
  {
    slug: "degenbroom",
    name: "DegenBroom",
    tagline: "Sweep empty Solana token accounts and reclaim rent SOL",
    tags: ["Solana", "SPL Token", "Token-2022", "TypeScript"],
    highlights: [
      "Non-custodial: scans the classic SPL Token program and Token-2022 in parallel, keys never leave the wallet.",
      "Shows exactly how much SOL is locked before you sign; closes up to 15 empty accounts per transaction.",
      "Six-plus free RPC endpoints with automatic retry on rate limits.",
    ],
    live: "https://degen-broom.vercel.app",
    repo: "https://github.com/farhanqaz/DegenBroom",
    stars: 1,
  },
  {
    slug: "timelock-savings",
    name: "Timelock Savings",
    tagline: "Soroban time-locked savings vault, deployed on Stellar mainnet",
    tags: ["Stellar", "Soroban", "Rust", "Mainnet"],
    highlights: [
      "Self-custodied vault: deposit now, withdraw only after the unlock timestamp you chose.",
      "Up to 20 concurrent savings goals per user, with on-chain locked / withdraw events for indexing.",
      "Live on Stellar mainnet and testnet.",
    ],
    live: "https://stellar-timelock-savings.vercel.app",
    repo: "https://github.com/farhanqaz/stellar-timelock-savings",
    stars: 1,
    context:
      "Mainnet contract CBBAMKDRCAXZOLG4MWWSUN5VQVSOHDEVOBR2XYJIXKUUZT32JC5JMJ55",
  },
  {
    slug: "authority-surface-ops",
    name: "Authority Surface Ops",
    tagline: "Solana AI Kit skill for operating live program authorities safely",
    tags: ["Solana", "Multisig", "AI Agents", "Shell"],
    highlights: [
      "Mint, freeze, metadata and upgrade authority operations in one workflow.",
      "Multisig pre-sign for high-risk operations plus drift detection against intended state.",
    ],
    repo: "https://github.com/farhanqaz/authority-surface-ops-skill",
  },
  {
    slug: "nirvana-infinity",
    name: "Nirvana Infinity",
    tagline: "Equity-Streaming on Solana: linear token unlocks synced to performance milestones",
    tags: ["Solana", "Rust", "TypeScript"],
    highlights: [
      "A specialized Solana program for Equity-Streaming, a hybrid distribution model that synchronizes continuous linear token unlocks with event-driven performance milestones.",
      "Base Layer guarantees liquidity for contributors; Milestone Layer pays out only when agreed performance targets land.",
      "Solves the gamble versus cashflow dilemma in Web3 contributor deals: no all-or-nothing cliff, no unearned vesting.",
    ],
    live: "https://nirvana-infinity.vercel.app",
    repo: "https://github.com/farhanqaz/nirvana-infinity",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    blurb: "The languages I reach for, from contract logic to the interface.",
    skills: ["TypeScript", "Rust", "Python", "JavaScript", "PHP", "Shell"],
  },
  {
    label: "Blockchain",
    blurb: "Contracts and clients on three chains, with keys staying client-side.",
    skills: [
      "NEAR NEP-141 / near-sdk",
      "Stellar Soroban contracts",
      "Solana web3.js",
      "SPL Token / Token-2022",
      "Phantom & Solflare",
    ],
  },
  {
    label: "Frontend",
    blurb: "Fast interfaces that make on-chain state readable by humans.",
    skills: ["Next.js App Router", "React 19", "Tailwind CSS v4", "HTML / CSS"],
  },
  {
    label: "Security",
    blurb: "Studied defensively, applied to the things I deploy.",
    skills: [
      "Network observation",
      "Wireshark / nmap",
      "Social engineering",
      "Authority & multisig ops",
    ],
  },
  {
    label: "Tooling",
    blurb: "The plumbing between an idea and a running deployment.",
    skills: ["Git & GitHub", "Linux CLI", "Vercel", "Cargo / npm", "AI coding agents"],
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: "Intern",
    company: "Universitas Teknologi Digital Indonesia",
    kind: "Magang · Internship",
    summary:
      "Internship at Universitas Teknologi Digital Indonesia.",
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Politeknik Artificial Intelligence Budi Mulia Dua",
    program: "Cybersecurity Engineering",
    programEn: "Bachelor of Applied Science (S1 Terapan)",
    degree: "S1 Terapan",
    period: "Sep 2026 – Sep 2030",
    status: "Semester 1",
    current: true,
    coursework: [
      "Pengantar Keamanan Siber",
      "Rekayasa Sosial",
      "Observasi Jaringan Dasar",
    ],
  },
  {
    institution: "SMK Muhammadiyah 1 Muntilan",
    program: "Rekayasa Perangkat Lunak",
    programEn: "Software Engineering",
    degree: "Vocational Diploma",
    period: "2021 – 2024",
  },
];

export const certifications: Certification[] = [
  { title: "Build on Stellar Bootcamp Certificate" },
  { title: "Web3 University Tour" },
  { title: "Mancer Work Trial: Token Distribution Protocol", issuer: "Mancer" },
  { title: "AWS Certifications", issuer: "Amazon Web Services" },
];
