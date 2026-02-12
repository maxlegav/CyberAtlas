"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Attack } from "@/types/attack";

interface AttackPanelProps {
  attack: Attack | null;
  onClose: () => void;
}

const TYPE_COLORS: Record<string, string> = {
  Ransomware: "bg-red-500/20 text-red-400 border-red-500/30",
  "Data Breach": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Phishing: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  DDoS: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  "Supply Chain": "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

export default function AttackPanel({ attack, onClose }: AttackPanelProps) {
  return (
    <AnimatePresence>
      {attack && (
        <>
          {/* Mobile: bottom sheet, Desktop: right panel */}
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] z-50
                       hidden sm:flex flex-col
                       bg-[#161622]/95 backdrop-blur-xl border-l border-white/10"
          >
            <PanelContent attack={attack} onClose={onClose} />
          </motion.div>

          {/* Mobile bottom sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 right-0 bottom-0 z-50 max-h-[70vh]
                       sm:hidden flex flex-col
                       bg-[#161622]/95 backdrop-blur-xl border-t border-white/10
                       rounded-t-2xl overflow-auto"
          >
            <PanelContent attack={attack} onClose={onClose} />
          </motion.div>

          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 sm:hidden"
          />
        </>
      )}
    </AnimatePresence>
  );
}

function PanelContent({
  attack,
  onClose,
}: {
  attack: Attack;
  onClose: () => void;
}) {
  const date = new Date(attack.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col h-full p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1 pr-4">
          <span
            className={`inline-block px-3 py-1 text-xs font-medium rounded-full border mb-3 ${
              TYPE_COLORS[attack.attackType] || ""
            }`}
          >
            {attack.attackType}
          </span>
          <h2 className="text-xl font-bold text-white leading-tight">
            {attack.title}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Details */}
      <div className="space-y-4 text-sm">
        <InfoRow label="Company" value={attack.company} />
        <InfoRow
          label="Location"
          value={`${attack.city ? attack.city + ", " : ""}${attack.country}`}
        />
        <InfoRow label="Date" value={date} />
        {attack.industry && (
          <InfoRow label="Industry" value={attack.industry} />
        )}

        <div className="pt-4 border-t border-white/10">
          <p className="text-gray-400 font-medium mb-2">Summary</p>
          <p className="text-gray-200 leading-relaxed">{attack.summary}</p>
        </div>

        <a
          href={attack.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg
                     bg-cyan-500/10 text-cyan-400 border border-cyan-500/20
                     hover:bg-cyan-500/20 transition-colors text-sm"
        >
          View Source
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-gray-500 font-medium w-24 shrink-0">{label}</span>
      <span className="text-gray-200">{value}</span>
    </div>
  );
}
