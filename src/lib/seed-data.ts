function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
  return d.toISOString();
}

export const seedAttacks = [
  {
    title: "Major Ransomware Attack on French Hospital Network",
    company: "CHU de Rennes",
    country: "France",
    city: "Rennes",
    coordinates: { lat: 48.1173, lng: -1.6778 },
    attackType: "Ransomware" as const,
    industry: "Healthcare",
    summary:
      "A sophisticated ransomware attack disrupted operations at CHU de Rennes, encrypting patient records and forcing the hospital to switch to manual processes for 72 hours.",
    sourceUrl: "https://example.com/chu-rennes-ransomware",
    publishedAt: daysAgo(1),
  },
  {
    title: "Data Breach Exposes 2M Customer Records",
    company: "TechVault Inc.",
    country: "United States",
    city: "San Francisco",
    coordinates: { lat: 37.7749, lng: -122.4194 },
    attackType: "Data Breach" as const,
    industry: "Technology",
    summary:
      "Cloud misconfiguration led to exposure of 2 million customer records including emails, hashed passwords, and billing addresses.",
    sourceUrl: "https://example.com/techvault-breach",
    publishedAt: daysAgo(2),
  },
  {
    title: "DDoS Attack Disrupts Banking Services",
    company: "Banco Nacional",
    country: "Brazil",
    city: "São Paulo",
    coordinates: { lat: -23.5505, lng: -46.6333 },
    attackType: "DDoS" as const,
    industry: "Finance",
    summary:
      "A massive DDoS attack peaking at 1.2 Tbps took down online banking services for over 6 hours, affecting millions of customers.",
    sourceUrl: "https://example.com/banco-ddos",
    publishedAt: daysAgo(3),
  },
  {
    title: "Supply Chain Attack via NPM Package",
    company: "DevStream GmbH",
    country: "Germany",
    city: "Berlin",
    coordinates: { lat: 52.52, lng: 13.405 },
    attackType: "Supply Chain" as const,
    industry: "Technology",
    summary:
      "Malicious code injected into a popular NPM package affected over 500 downstream projects, exfiltrating environment variables and API keys.",
    sourceUrl: "https://example.com/devstream-supply-chain",
    publishedAt: daysAgo(4),
  },
  {
    title: "Phishing Campaign Targets Government Officials",
    company: "Ministry of Defence",
    country: "United Kingdom",
    city: "London",
    coordinates: { lat: 51.5074, lng: -0.1278 },
    attackType: "Phishing" as const,
    industry: "Government",
    summary:
      "Spear-phishing campaign using AI-generated content targeted senior UK government officials, compromising several email accounts.",
    sourceUrl: "https://example.com/uk-mod-phishing",
    publishedAt: daysAgo(5),
  },
  {
    title: "Ransomware Shuts Down Toyota Supplier",
    company: "Kojima Industries",
    country: "Japan",
    city: "Tokyo",
    coordinates: { lat: 35.6762, lng: 139.6503 },
    attackType: "Ransomware" as const,
    industry: "Manufacturing",
    summary:
      "Ransomware attack on parts supplier forced Toyota to halt production across 14 factories, impacting output of approximately 13,000 vehicles.",
    sourceUrl: "https://example.com/kojima-ransomware",
    publishedAt: daysAgo(6),
  },
  {
    title: "Massive Data Leak from Telecom Provider",
    company: "TeleStar Communications",
    country: "India",
    city: "Mumbai",
    coordinates: { lat: 19.076, lng: 72.8777 },
    attackType: "Data Breach" as const,
    industry: "Telecommunications",
    summary:
      "Personal data of 50 million subscribers leaked including phone numbers, addresses, and Aadhaar numbers through an unsecured API endpoint.",
    sourceUrl: "https://example.com/telestar-leak",
    publishedAt: daysAgo(7),
  },
  {
    title: "DDoS Attack on Australian Stock Exchange",
    company: "ASX Limited",
    country: "Australia",
    city: "Sydney",
    coordinates: { lat: -33.8688, lng: 151.2093 },
    attackType: "DDoS" as const,
    industry: "Finance",
    summary:
      "Coordinated DDoS attack disrupted trading for 4 hours on the Australian Stock Exchange, causing an estimated $200M in delayed transactions.",
    sourceUrl: "https://example.com/asx-ddos",
    publishedAt: daysAgo(8),
  },
  {
    title: "Ransomware Hits South African Port Authority",
    company: "Transnet SOC",
    country: "South Africa",
    city: "Cape Town",
    coordinates: { lat: -33.9249, lng: 18.4241 },
    attackType: "Ransomware" as const,
    industry: "Logistics",
    summary:
      "Ransomware attack on port authority systems caused massive shipping delays at major South African ports, with economic losses estimated at $50M/day.",
    sourceUrl: "https://example.com/transnet-ransomware",
    publishedAt: daysAgo(10),
  },
  {
    title: "Supply Chain Attack on Kenyan Mobile Money",
    company: "M-Pay Kenya",
    country: "Kenya",
    city: "Nairobi",
    coordinates: { lat: -1.2921, lng: 36.8219 },
    attackType: "Supply Chain" as const,
    industry: "Finance",
    summary:
      "Compromised third-party SDK in mobile money app siphoned transaction data and credentials from 5 million users across East Africa.",
    sourceUrl: "https://example.com/mpay-supply-chain",
    publishedAt: daysAgo(12),
  },
];
