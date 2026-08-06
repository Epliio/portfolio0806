"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import "./BorderGlow.css";

type BorderGlowProps = {
  children?: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
};

function parseHSL(value: string) {
  const parts = value.replaceAll("%", "").trim().split(" ").filter(Boolean).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return { h: 40, s: 80, l: 80 };
  return { h: parts[0], s: parts[1], l: parts[2] };
}

function buildGlowVars(glowColor: string, intensity: number) {
  const { h, s, l } = parseHSL(glowColor);
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  return Object.fromEntries(opacities.map((opacity, index) => [
    `--glow-color${keys[index]}`,
    `hsl(${h}deg ${s}% ${l}% / ${Math.min(opacity * intensity, 100)}%)`,
  ]));
}

export default function BorderGlow({
  children,
  className = "",
  edgeSensitivity = 30,
  glowColor = "40 80 80",
  backgroundColor = "transparent",
  borderRadius = 18,
  glowRadius = 40,
  glowIntensity = 1,
  coneSpread = 25,
  animated = false,
  colors = ["#c084fc", "#f472b6", "#38bdf8"],
  fillOpacity = 0,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLSpanElement>(null);

  const getHost = useCallback(() => {
    const card = cardRef.current;
    if (!card) return null;
    return card.closest<HTMLElement>(".project-card,.gateway,.lab-tile,.portrait-frame") ?? card.parentElement;
  }, []);

  const handlePointerMove = useCallback((event: PointerEvent) => {
    const card = cardRef.current;
    const host = getHost();
    if (!card || !host) return;
    const rect = host.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const kx = dx === 0 ? Infinity : cx / Math.abs(dx);
    const ky = dy === 0 ? Infinity : cy / Math.abs(dy);
    const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    card.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
    card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
  }, [getHost]);

  useEffect(() => {
    const card = cardRef.current;
    const host = getHost();
    if (!card || !host) return;
    const reset = () => card.style.setProperty("--edge-proximity", "0");
    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerleave", reset);
    return () => {
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", reset);
    };
  }, [getHost, handlePointerMove]);

  useEffect(() => {
    const card = cardRef.current;
    if (!animated || !card) return;
    card.classList.add("sweep-active");
    card.style.setProperty("--cursor-angle", "110deg");
    card.style.setProperty("--edge-proximity", "100");
    const timer = window.setTimeout(() => {
      card.style.setProperty("--edge-proximity", "0");
      card.classList.remove("sweep-active");
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [animated]);

  const palette = colors.length >= 3 ? colors : ["#c084fc", "#f472b6", "#38bdf8"];
  const style = {
    "--card-bg": backgroundColor,
    "--edge-sensitivity": edgeSensitivity,
    "--border-radius": `${borderRadius}px`,
    "--glow-padding": `${glowRadius}px`,
    "--cone-spread": coneSpread,
    "--fill-opacity": fillOpacity,
    "--glow-one": palette[0],
    "--glow-two": palette[1],
    "--glow-three": palette[2],
    ...buildGlowVars(glowColor, glowIntensity),
  } as CSSProperties;

  return (
    <span ref={cardRef} className={`border-glow-card border-glow-overlay ${className}`} style={style} aria-hidden={children ? undefined : true}>
      <span className="edge-light" />
      {children ? <span className="border-glow-inner">{children}</span> : null}
    </span>
  );
}