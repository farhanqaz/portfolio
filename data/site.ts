// Single source of truth for all site content.
// Edit this file to update the portfolio — no other file needs changing for copy.

export type LinkItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export type Project = {
  /** Stable id, used as the anchor target. */
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  highlights: string[];
  live?: string;
  repo: string;
  stars?: number;
  /** Featured projects render larger in the grid. */
  featured?: boolean;
  /** Optional human note about where this was built. */
  context?: string;
  /** Optional language byte breakdown. */
  languages?: { name: string; bytes: number }[];
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export type Stat = {
  value: string;
  label: string;
};

export type EducationEntry = {
  institution: string;
  program: string;
  programEn: string;
  degree: string;
  period: string;
  status?: string;
  nim?: string;
  coursework?: string[];
  current?: boolean;
};

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  duration: string;
  location?: string;
  summary: string;
};

export type Certification = {
  title: string;
  issuer?: string;
};

export const site = {
  name: "Muhammad Farhan Hidayat",
  monogram: "MF",
  handle: "farhanqaz",
  role: "Web3 Enthusiast & On-chain Builder",
  location: "Magelang Tengah, Jawa Tengah",
  locationNote: "Indonesia",
  bio: "Hi Lets Connect",
  pitch:
    "Self-taught developer passionate about Web3 and blockchain — shipping trustless finance on Stellar Soroban and Solana, built around verifiable trust and self-custody.",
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
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats: Stat[] = [
  { value: "10", label: "Public repos" },
  { value: "93", label: "Commits in 2026" },
  { value: "4", label: "Live deployments" },
  { value: "5", label: "Languages" },
];

export const aboutParagraphs: string[] = [
  "I'm a self-taught developer passionate about Web3 and blockchain technology, driven by curiosity and a strong building mindset. I fast-track my growth through hands-on bootcamps and community projects — from a Build on Stellar bootcamp to hackathon MVPs shipped on Soroban and Solana.",
  "Formally I'm studying Cybersecurity Engineering (Bachelor of Applied Science) at Politeknik Artificial Intelligence Budi Mulia Dua, after a Software Engineering diploma at SMK Muhammadiyah 1 Muntilan. My coursework covers network observation and enumeration, Wireshark and nmap labs, and the fundamentals of social engineering — the attacker's playbook, studied so I can build defensively.",
];

export const projects: Project[] = [
  {
    slug: "roundchain",
    name: "RoundChain",
    tagline:
      "Trustless arisan (ROSCA) on Stellar Soroban — APAC hackathon MVP",
    description:
      "Rotating savings circles where the rules live on-chain: collateral escrowed at join, payout order drawn fairly, and enforcement that doesn't depend on trusting the organizer.",
    tags: ["TypeScript", "Rust", "Soroban", "Stellar", "SCSS"],
    highlights: [
      "On-chain rotating savings circles with collateral escrow — USDC locked at join.",
      "Fair payout order via a Fisher–Yates shuffle on the Soroban PRNG.",
      "Auto-start when the circle is full; permissionless slashing on missed contributions.",
      "Persistent on-chain trust score gates entry; platform fee configurable (default 1%, max 5%) and read via get_fee_config.",
    ],
    live: "https://round-chain.vercel.app",
    repo: "https://github.com/farhanqaz/RoundChain",
    stars: 1,
    featured: true,
    context:
      "Built for the APAC Stellar Hackathon (Rise In × Stellar Development Foundation), Local Finance & Real World Access track.",
    languages: [
      { name: "TypeScript", bytes: 198885 },
      { name: "Rust", bytes: 55567 },
      { name: "CSS", bytes: 20523 },
    ],
  },
  {
    slug: "degenbroom",
    name: "DegenBroom",
    tagline: "Sweep empty Solana token accounts and reclaim rent SOL",
    description:
      "A non-custodial cleanup tool that finds your empty token accounts and closes them so the rent locked inside comes back to you.",
    tags: ["TypeScript", "Solana", "SPL Token", "Token-2022", "CSS"],
    highlights: [
      "Scans the classic SPL Token program and Token-2022 in parallel.",
      "Shows exactly how much SOL is locked before you sign anything.",
      "Closes up to 15 empty accounts per transaction.",
      "6+ free RPC endpoints with automatic retry on rate limits — and keys never leave the wallet.",
    ],
    live: "https://degen-broom.vercel.app",
    repo: "https://github.com/farhanqaz/DegenBroom",
    stars: 1,
    featured: true,
    languages: [
      { name: "TypeScript", bytes: 36608 },
      { name: "CSS", bytes: 9601 },
    ],
  },
  {
    slug: "stellar-timelock-savings",
    name: "stellar-timelock-savings",
    tagline: "Soroban time-locked savings vault on Stellar testnet",
    description:
      "A self-custodied savings vault: deposit now, withdraw only after the unlock timestamp you chose.",
    tags: ["TypeScript", "Rust", "Soroban", "Stellar", "Mainnet"],
    highlights: [
      "Deposit with a custom unlock timestamp and time-gated withdrawal.",
      "Up to 20 concurrent savings goals per user.",
      "On-chain locked / withdraw events emitted for indexing.",
      "Deployed to Stellar Mainnet and Testnet contracts.",
    ],
    live: "https://stellar-timelock-savings.vercel.app",
    repo: "https://github.com/farhanqaz/stellar-timelock-savings",
    stars: 1,
    context:
      "Mainnet CBBAMKDRCAXZOLG4MWWSUN5VQVSOHDEVOBR2XYJIXKUUZT32JC5JMJ55 · Testnet CBDKF3AXX3WA4N4GKCLGACG6L7JFTG7JJWQNXEASD63SCRLF2J7KRIUA",
  },
  {
    slug: "authority-surface-ops-skill",
    name: "authority-surface-ops-skill",
    tagline: "Live on-chain admin surface ops skill for Solana AI Kit",
    description:
      "An AI agent skill for operating the authority surface of a live Solana program safely.",
    tags: ["Shell", "Solana", "Multisig", "AI Agents"],
    highlights: [
      "Mint, freeze, metadata and upgrade authorities in one workflow.",
      "Multisig pre-sign support for high-risk operations.",
      "Drift detection between intended and on-chain authority state.",
    ],
    repo: "https://github.com/farhanqaz/authority-surface-ops-skill",
    languages: [{ name: "Shell", bytes: 14086 }],
  },
  {
    slug: "web-galery",
    name: "Web-Galery",
    tagline: "A PHP web photo gallery",
    description: "A simple PHP-built web photo gallery.",
    tags: ["PHP", "Web"],
    highlights: ["PHP photo gallery with a classic server-rendered stack."],
    repo: "https://github.com/farhanqaz/Web-Galery",
    stars: 1,
    languages: [{ name: "PHP", bytes: 0 }],
  },
  {
    slug: "nirvana-infinity",
    name: "nirvana-infinity",
    tagline: "A TypeScript web experience, deployed on Vercel",
    description:
      "An experimental TypeScript front-end project, live on Vercel.",
    tags: ["TypeScript", "Vercel"],
    highlights: ["TypeScript front-end deployed live on Vercel."],
    live: "https://nirvana-infinity.vercel.app",
    repo: "https://github.com/farhanqaz/nirvana-infinity",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "Rust", "PHP", "Python", "Shell"],
  },
  {
    label: "Frontend",
    skills: ["Next.js (App Router)", "React 19", "Tailwind CSS v4", "HTML/CSS"],
  },
  {
    label: "Blockchain",
    skills: [
      "Stellar Soroban (Rust contracts)",
      "Solana (web3.js, SPL Token & Token-2022)",
      "Wallet adapters (Phantom, Solflare)",
      "Vercel deployments",
    ],
  },
  {
    label: "Security / Cyber",
    skills: [
      "Network observation & enumeration CLI tooling",
      "Wireshark / nmap labs",
      "Social engineering fundamentals",
      "On-chain authority / multisig ops",
    ],
  },
  {
    label: "Tooling",
    skills: [
      "Git & GitHub",
      "node / npm",
      "Linux CLI",
      "AI coding agents (OpenCode / Claude Code)",
      "Vercel",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Politeknik Artificial Intelligence Budi Mulia Dua (PLAI BMD)",
    program: "Cybersecurity Engineering",
    programEn: "Bachelor of Applied Science (S1 Terapan)",
    degree: "S1 Terapan",
    period: "Sep 2026 – Sep 2030",
    status: "Semester 1",
    nim: "2626214026",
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
    current: false,
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: "Food Server",
    company: "Pengilon",
    period: "Oct 2025 – Apr 2026",
    duration: "7 months",
    location: "Daerah Istimewa Yogyakarta, Indonesia",
    summary:
      "Guest-facing service role alongside studies — order handling, service flow, and working under peak-hour pressure.",
  },
  {
    role: "Intern",
    company: "Holiday Inn Resort Batam",
    period: "Oct 2024 – Apr 2025",
    duration: "7 months",
    location: "Batam, Indonesia",
    summary:
      "Hospitality internship in a resort operation — service standards, teamwork, and attention to detail.",
  },
];

export const certifications: Certification[] = [
  {
    title: "Build on Stellar Bootcamp",
    issuer: "Universitas Teknologi Digital Indonesia",
  },
  { title: "Web3 University Tour" },
  { title: "Mancer Work Trial: Token Distribution Protocol", issuer: "Mancer" },
  { title: "AWS Certifications", issuer: "Amazon Web Services" },
];

export const topSkills = ["Stellar Soroban", "TypeScript"];
