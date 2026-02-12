export interface Attack {
  _id: string;
  title: string;
  company: string;
  country: string;
  city?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  attackType: "Ransomware" | "Data Breach" | "Phishing" | "DDoS" | "Supply Chain";
  industry?: string;
  summary: string;
  sourceUrl: string;
  publishedAt: string;
  createdAt: string;
}

export type AttackType = Attack["attackType"];

export const ATTACK_TYPES: AttackType[] = [
  "Ransomware",
  "Data Breach",
  "Phishing",
  "DDoS",
  "Supply Chain",
];

export interface AttackFilters {
  period: "24h" | "7d" | "30d";
  types: AttackType[];
  country: string;
}
