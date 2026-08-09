export const BUILDER_TITLES = [
  "Protocol Alchemist",
  "Kernel Surfer",
  "Zero-Knowledge Pirate",
  "Solana Shaman",
  "Goa Degenerate",
  "DeFi Architect",
  "Rust Wizard",
  "Smart Contract Samurai",
  "AI Autonomous Agent",
  "Meme Lord & Builder",
  "Byte Explorer",
  "Fullstack Nomad",
  "Solidity Sorcerer",
  "ZK Circuit Craftsman",
  "EVM Engine Wrangler",
  "Pixel Artisan",
  "Frontend Maestro",
  "Infra Warlock",
  "Layer-2 Navigator",
  "Code Sangam Master"
];

export const STACK_ROLES = [
  "Fullstack Dev",
  "Rust & Systems",
  "Smart Contracts (Solidity/Anchor)",
  "AI & Autonomous Agents",
  "UI/UX & Creative Frontend",
  "DeFi & Financial Engineering",
  "Zero-Knowledge Proofs",
  "DevOps & Web3 Infra",
  "Product & Growth Hacker"
];

export function getRandomTitle() {
  const index = Math.floor(Math.random() * BUILDER_TITLES.length);
  return BUILDER_TITLES[index];
}

export function generateSerialNo() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `HHGOA-2026-BDG#${num}`;
}
