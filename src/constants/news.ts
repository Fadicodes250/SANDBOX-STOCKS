export interface NewsEvent {
  id: string;
  headline: string;
  targetTicker: string;
  impact: number; // >1 is bullish, <1 is bearish
}

export const NEWS_EVENTS: NewsEvent[] = [
  // OBOS - OrbitOS (Core OS)
  {
    id: 'obos-1',
    headline: "OrbitOS v12 leak reveals revolutionary kernel optimizations",
    targetTicker: "OBOS",
    impact: 1.4,
  },
  {
    id: 'obos-2',
    headline: "Major security vulnerability discovered in OrbitOS legacy drivers",
    targetTicker: "OBOS",
    impact: 0.6,
  },
  // CYBR - CyberDyne (AI/Robotics)
  {
    id: 'cybr-1',
    headline: "CyberDyne's NeuralLink-2 passes human trial safety protocols",
    targetTicker: "CYBR",
    impact: 1.8,
  },
  {
    id: 'cybr-2',
    headline: "Government labels CyberDyne automation as 'monopolistic'",
    targetTicker: "CYBR",
    impact: 0.75,
  },
  // GALA - Galactic (Space tourism)
  {
    id: 'gala-1',
    headline: "Galactic successfully lands first commercial shuttle on Titan",
    targetTicker: "GALA",
    impact: 2.0,
  },
  {
    id: 'gala-2',
    headline: "Galactic faces helium-3 shortage; moon projects delayed",
    targetTicker: "GALA",
    impact: 0.7,
  },
  // STLR - Stellar (Clean energy)
  {
    id: 'stlr-1',
    headline: "Stellar launches world's first sustained fusion plant in Neo-Tokyo",
    targetTicker: "STLR",
    impact: 1.6,
  },
  {
    id: 'stlr-2',
    headline: "New lithium extraction tax threatens Stellar's battery margins",
    targetTicker: "STLR",
    impact: 0.85,
  },
  // NEXS - Nexus (Quantum computing)
  {
    id: 'nexs-1',
    headline: "Nexus Q-Bit processor breaks RSA encryption in seconds",
    targetTicker: "NEXS",
    impact: 1.9,
  },
  {
    id: 'nexs-2',
    headline: "Quantum decoherence issues plague Nexus' latest server farm",
    targetTicker: "NEXS",
    impact: 0.65,
  },
];
