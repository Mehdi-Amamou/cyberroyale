// Game Configuration
export const SITE_TITLE = "Cyber Royale";
export const SITE_TAGLINE = "Level Up Your Security. Defend Your Digital Life.";
export const SITE_DESCRIPTION = "Level Up Your Security. Defend Your Digital Life.";

// Rank System (Clash Royale inspired)
export const RANKS = [
  { id: 1, name: "Digital Rookie", xpRequired: 0, color: "#8B8B8B", emoji: "🟢" },
  { id: 2, name: "Cyber Soldier", xpRequired: 500, color: "#4A90E2", emoji: "🔵" },
  { id: 3, name: "Threat Hunter", xpRequired: 1500, color: "#9B59B6", emoji: "🟣" },
  { id: 4, name: "Firewall Guardian", xpRequired: 3000, color: "#E74C3C", emoji: "🔴" },
  { id: 5, name: "Cyber Elite", xpRequired: 5000, color: "#F39C12", emoji: "🟡" },
  { id: 6, name: "Most Cyber Aware User", xpRequired: 10000, color: "#FFD700", emoji: "🏆" }
];

// Mission Categories
export const MISSIONS = [
  // Tier 1: Essential (50 XP)
  {
    id: "2fa-facebook",
    title: "Enable 2FA on Facebook",
    description: "Protect your Facebook account from hijacking",
    xp: 50,
    tier: 1,
    icon: "🔐",
    verificationTips: "Screenshot showing 'Two-factor authentication: ON' in Security Settings",
    tunisianContext: "70% of Tunisian account hacks start with Facebook"
  },
  {
    id: "2fa-gmail",
    title: "Enable 2FA on Gmail",
    description: "Secure your primary email account",
    xp: 50,
    tier: 1,
    icon: "🔐",
    verificationTips: "Screenshot showing '2-Step Verification: On' in Google Account",
    tunisianContext: "Your email is the gateway to all other accounts"
  },
  {
    id: "2fa-instagram",
    title: "Enable 2FA on Instagram",
    description: "Add two-factor authentication to Instagram",
    xp: 50,
    tier: 1,
    icon: "🔐",
    verificationTips: "Screenshot from Settings → Security → Two-Factor Authentication",
    tunisianContext: "Instagram account theft is rising in Tunisia"
  },
  {
    id: "strong-password",
    title: "Set Strong Password",
    description: "Create a password with 12+ characters, numbers, and symbols",
    xp: 50,
    tier: 1,
    icon: "🔑",
    verificationTips: "Use a password manager screenshot or strength indicator",
    tunisianContext: "Weak passwords = easy targets for hackers"
  },
  
  // Tier 2: Important (100 XP)
  {
    id: "2fa-whatsapp",
    title: "Enable WhatsApp 2-Step Verification",
    description: "Protect your WhatsApp from SIM swap attacks",
    xp: 100,
    tier: 2,
    icon: "🛡️",
    verificationTips: "Screenshot showing PIN enabled in Settings → Account → Two-step verification",
    tunisianContext: "WhatsApp theft via SIM swap is common in Tunisia"
  },
  {
    id: "recovery-email",
    title: "Add Recovery Email",
    description: "Add a backup email to your main account",
    xp: 100,
    tier: 2,
    icon: "🛡️",
    verificationTips: "Screenshot showing recovery email added in account settings",
    tunisianContext: "Lost access? Recovery email saves your account"
  },
  {
    id: "review-devices",
    title: "Review Login Devices",
    description: "Check and remove suspicious devices from Google/Facebook",
    xp: 100,
    tier: 2,
    icon: "🛡️",
    verificationTips: "Screenshot of device list with only recognized devices",
    tunisianContext: "Unknown devices = potential breach"
  },
  
  // Tier 3: Advanced (200 XP)
  {
    id: "banking-2fa",
    title: "Secure Banking App",
    description: "Enable all security features on your bank app (BIAT, STB, BNA)",
    xp: 200,
    tier: 3,
    icon: "🏦",
    verificationTips: "Screenshot showing 2FA enabled on banking app",
    tunisianContext: "Banking fraud increased 40% in Tunisia in 2024"
  },
  {
    id: "sim-lock",
    title: "Enable SIM Lock/PIN",
    description: "Add a PIN to your SIM card to prevent SIM swap attacks",
    xp: 200,
    tier: 3,
    icon: "📱",
    verificationTips: "Screenshot of SIM lock settings enabled",
    tunisianContext: "SIM swapping is a major threat in Tunisia"
  },
  {
    id: "authenticator-app",
    title: "Install Authenticator App",
    description: "Use Google Authenticator or Authy for stronger 2FA",
    xp: 200,
    tier: 3,
    icon: "🔐",
    verificationTips: "Screenshot showing authenticator app with at least 2 accounts added",
    tunisianContext: "Authenticator apps are more secure than SMS codes"
  }
];

// Calculate user rank based on XP
export function getUserRank(xp: number) {
  // Find the highest rank the user has achieved
  let currentRank = RANKS[0];
  
  for (const rank of RANKS) {
    if (xp >= rank.xpRequired) {
      currentRank = rank;
    } else {
      break;
    }
  }
  
  // Find next rank
  const currentIndex = RANKS.findIndex(r => r.id === currentRank.id);
  const nextRank = currentIndex < RANKS.length - 1 ? RANKS[currentIndex + 1] : null;
  
  return {
    current: currentRank,
    next: nextRank,
    progress: nextRank 
      ? ((xp - currentRank.xpRequired) / (nextRank.xpRequired - currentRank.xpRequired)) * 100 
      : 100
  };
}

// Calculate risk score (0-100, lower is better)
export function calculateRiskScore(completedMissions: string[]) {
  const totalMissions = MISSIONS.length;
  const completed = completedMissions.length;
  
  // Base score (100 = maximum risk)
  let riskScore = 100;
  
  // Each completed mission reduces risk
  const riskReduction = (completed / totalMissions) * 70; // Max 70 points reduction
  riskScore -= riskReduction;
  
  // Bonus reduction for critical missions
  const criticalMissions = ["2fa-facebook", "2fa-gmail", "2fa-whatsapp", "banking-2fa"];
  const criticalCompleted = completedMissions.filter(m => criticalMissions.includes(m)).length;
  const criticalBonus = (criticalCompleted / criticalMissions.length) * 20; // Max 20 points bonus
  riskScore -= criticalBonus;
  
  return Math.max(0, Math.round(riskScore));
}

export function getRiskLevel(score: number): { level: string; color: string; emoji: string } {
  if (score >= 70) return { level: "Critical", color: "#E74C3C", emoji: "🚨" };
  if (score >= 50) return { level: "High", color: "#E67E22", emoji: "⚠️" };
  if (score >= 30) return { level: "Medium", color: "#F39C12", emoji: "⚡" };
  if (score >= 15) return { level: "Low", color: "#3498DB", emoji: "🛡️" };
  return { level: "Minimal", color: "#2ECC71", emoji: "✅" };
}