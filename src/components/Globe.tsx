"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Attack } from "@/types/attack";

const GlobeGL = dynamic(() => import("react-globe.gl"), { ssr: false });

interface GlobeProps {
  attacks: Attack[];
  onAttackClick: (attack: Attack) => void;
}

const ATTACK_COLORS: Record<string, string> = {
  Ransomware: "#ff1744",
  "Data Breach": "#ff9100",
  Phishing: "#ffea00",
  DDoS: "#00e5ff",
  "Supply Chain": "#d500f9",
};

export default function Globe({ attacks, onAttackClick }: GlobeProps) {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const update = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const pointsData = useMemo(
    () =>
      attacks.map((a) => ({
        lat: a.coordinates.lat,
        lng: a.coordinates.lng,
        size: 0.6,
        color: ATTACK_COLORS[a.attackType] || "#ff1744",
        attack: a,
        label: `${a.company} — ${a.attackType}`,
      })),
    [attacks]
  );

  const handlePointClick = useCallback(
    (point: object) => {
      const p = point as (typeof pointsData)[number];
      onAttackClick(p.attack);
    },
    [onAttackClick]
  );

  return (
    <div className="absolute inset-0">
      <GlobeGL
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        pointsData={pointsData}
        pointLat="lat"
        pointLng="lng"
        pointColor="color"
        pointAltitude={0.01}
        pointRadius="size"
        pointLabel="label"
        onPointClick={handlePointClick}
        atmosphereColor="#00e5ff"
        atmosphereAltitude={0.15}
        animateIn={true}
        width={dimensions.width}
        height={dimensions.height}
      />
    </div>
  );
}
