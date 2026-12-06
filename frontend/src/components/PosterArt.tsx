import type { ReactNode } from "react";
import { useState } from "react";


// It is shown until a real poster (posterUrl) is available.

// [background, foreground, accent]
const palettes = [
  ["#1F2A33", "#E8E4DA", "#E3B64F"],
  ["#E9DCCB", "#2B2622", "#C86B4A"],
  ["#123A3A", "#F1E6D0", "#D8602F"],
  ["#12263A", "#F4F0E6", "#E4437A"],
  ["#7A1F2B", "#F3E2C8", "#E7B567"],
  ["#3C6E8F", "#FFF3D6", "#F2B85B"],
  ["#C9854A", "#2B1A10", "#F1D9A8"],
  ["#2A4A7A", "#F6EEDC", "#F2A93B"],
  ["#E8553F", "#FFF1E0", "#FFC6A3"],
  ["#D07A2A", "#1A1208", "#F7D08A"],
  ["#E7A6B8", "#2A1830", "#FFE6A8"],
  ["#1B2D6B", "#E6EEFF", "#3FA7E0"],
  ["#2F4A3A", "#EEF0E6", "#E3B64F"],
  ["#101010", "#F2EDE0", "#E3B64F"],
  ["#B5322E", "#FBEBD0", "#5E8F4F"],
  ["#1B1B1B", "#EDE6D6", "#C9A24A"],
];

const shapes = [
  "orbit", "bridge", "flame", "neon", "frame", "waves", "road", "dots",
  "sun", "city", "tower", "moon", "stairs", "drum", "heart", "blinds",
];

// Turns a title into a number, so the same title always gives the same poster.
function hashTitle(title: string) {
  let hash = 0;
  for (const letter of title) {
    hash = (hash * 31 + letter.charCodeAt(0)) >>> 0;
  }
  return hash;
}

// Splits a long title into short lines so it fits on the poster.
function splitTitle(title: string) {
  const lines: string[] = [];
  let line = "";

  for (const word of title.toUpperCase().split(" ")) {
    if (line && (line + " " + word).length > 14) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + " " + word : word;
    }
  }
  lines.push(line);
  return lines;
}

interface ShapeProps {
  name: string;
  bg: string;
  fg: string;
  accent: string;
}

function Shape({ name, bg, fg, accent }: ShapeProps): ReactNode {
  switch (name) {
    case "orbit":
      return (
        <>
          <ellipse cx="100" cy="125" rx="72" ry="26" fill="none" stroke={fg} strokeWidth="1.5" />
          <ellipse cx="100" cy="125" rx="50" ry="92" fill="none" stroke={fg} strokeWidth="1.5" transform="rotate(24 100 125)" />
          <circle cx="100" cy="125" r="16" fill={accent} />
        </>
      );
    case "bridge":
      return (
        <>
          <path d="M20 170 Q100 70 180 170" fill="none" stroke={fg} strokeWidth="2" />
          <path d="M20 170H180" stroke={fg} strokeWidth="2" />
          <circle cx="42" cy="146" r="9" fill={accent} />
          <circle cx="158" cy="146" r="9" fill={fg} />
        </>
      );
    case "flame":
      return (
        <>
          <path d="M100 60 C122 110 156 124 134 182 C122 208 78 208 66 182 C46 134 88 112 100 60 Z" fill={accent} />
          <path d="M100 120 C108 140 120 148 112 170 C106 182 94 182 88 170 C82 150 96 140 100 120 Z" fill={fg} opacity="0.85" />
        </>
      );
    case "neon":
      return (
        <>
          {[130, 90, 140, 70, 110].map((width, i) => (
            <rect key={i} x={35 + (i % 2) * 10} y={62 + i * 26} width={width} height="7" fill={i % 2 ? fg : accent} />
          ))}
        </>
      );
    case "frame":
      return (
        <>
          <rect x="48" y="52" width="104" height="150" fill="none" stroke={fg} strokeWidth="2" />
          <rect x="60" y="64" width="80" height="62" fill={accent} />
          <path d="M100 126V202M48 160H152" stroke={fg} strokeWidth="2" />
        </>
      );
    case "waves":
      return (
        <>
          <circle cx="100" cy="92" r="30" fill={accent} />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M0 ${140 + i * 20} Q25 ${122 + i * 20} 50 ${140 + i * 20} T100 ${140 + i * 20} T150 ${140 + i * 20} T200 ${140 + i * 20}`}
              fill="none"
              stroke={fg}
              strokeWidth="2"
            />
          ))}
        </>
      );
    case "road":
      return (
        <>
          <circle cx="100" cy="112" r="28" fill={accent} />
          <path d="M0 150H200" stroke={fg} strokeWidth="2" />
          <polygon points="92,150 108,150 190,250 10,250" fill={fg} />
          <path d="M100 160V250" stroke={accent} strokeWidth="3" strokeDasharray="10 12" />
        </>
      );
    case "dots":
      return (
        <>
          {Array.from({ length: 42 }, (_, n) => {
            const x = n % 6;
            const y = Math.floor(n / 6);
            return (
              <circle
                key={n}
                cx={32 + x * 27}
                cy={62 + y * 24}
                r={2 + ((x * 3 + y * 5) % 4)}
                fill={(x + y) % 5 ? fg : accent}
                opacity={(x + y) % 5 ? 0.7 : 1}
              />
            );
          })}
        </>
      );
    case "sun":
      return (
        <>
          <circle cx="100" cy="128" r="62" fill={accent} />
          <path d="M30 190H170" stroke={fg} strokeWidth="2" />
        </>
      );
    case "city":
      return (
        <>
          <circle cx="100" cy="112" r="44" fill={accent} />
          {[60, 90, 50, 110, 70, 100, 45, 80].map((height, i) => (
            <rect key={i} x={20 + i * 20} y={210 - height} width="16" height={height} fill={fg} />
          ))}
        </>
      );
    case "tower":
      return (
        <>
          <rect x="76" y="48" width="48" height="162" fill={fg} />
          {Array.from({ length: 16 }, (_, n) => {
            const x = n % 2;
            const y = Math.floor(n / 2);
            return <rect key={n} x={84 + x * 20} y={58 + y * 18} width="10" height="10" fill={(x + y) % 3 ? bg : accent} />;
          })}
        </>
      );
    case "moon":
      return (
        <>
          <circle cx="100" cy="125" r="56" fill={accent} />
          <circle cx="122" cy="108" r="50" fill={bg} />
          <circle cx="40" cy="60" r="2" fill={fg} />
          <circle cx="160" cy="190" r="2" fill={fg} />
          <circle cx="150" cy="60" r="1.5" fill={fg} />
        </>
      );
    case "stairs":
      return (
        <>
          <path d="M28 210H64V182H96V154H128V126H160V98H190V210Z" fill={fg} />
          <circle cx="62" cy="94" r="14" fill={accent} />
        </>
      );
    case "drum":
      return (
        <>
          <circle cx="100" cy="140" r="58" fill="none" stroke={fg} strokeWidth="3" />
          <circle cx="100" cy="140" r="38" fill="none" stroke={accent} strokeWidth="2" />
          <path d="M38 62L92 128M162 62L108 128" stroke={accent} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "heart":
      return (
        <>
          <path d="M100 196 C36 152 46 88 100 120 C154 88 164 152 100 196 Z" fill={accent} />
          <circle cx="100" cy="70" r="5" fill={fg} />
        </>
      );
    default:
      return (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x="0" y={64 + i * 20} width="200" height="8" fill={i % 3 ? fg : accent} transform="skewY(-10)" />
          ))}
        </>
      );
  }
}

interface PosterArtProps {
  title: string;
  year?: string;
  posterUrl?: string | null;
}

function PosterArt({ title, year, posterUrl }: PosterArtProps) {
  const [imageError, setImageError] = useState(false);

  if (posterUrl && !imageError) {
    return (
      <img
        src={posterUrl}
        alt={`${title} poster`}
        className="block aspect-[2/3] w-full object-cover"
        onError={() => setImageError(true)}
      />
    );
  }

  const hash = hashTitle(title);
  const [bg, fg, accent] = palettes[hash % palettes.length];
  const shape = shapes[(hash >>> 4) % shapes.length];
  const lines = splitTitle(title);

  return (
    <svg
      viewBox="0 0 200 300"
      role="img"
      aria-label={`Poster artwork for ${title}`}
      className="block aspect-[2/3] w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="300" fill={bg} />
      <Shape name={shape} bg={bg} fg={fg} accent={accent} />
      <rect x="8" y="8" width="184" height="284" fill="none" stroke={fg} strokeOpacity="0.35" />

      {year && (
        <text x="18" y="26" fontFamily="Zilla Slab, Georgia, serif" fontSize="8" fontWeight="700" letterSpacing="1.5" fill={fg} fillOpacity="0.8">
          {year}
        </text>
      )}

      {lines.map((line, i) => (
        <text
          key={i}
          x="100"
          y={278 - (lines.length - 1 - i) * 15}
          textAnchor="middle"
          fontFamily="Zilla Slab, Georgia, serif"
          fontSize="14"
          fontWeight="700"
          letterSpacing="1.2"
          fill={fg}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}
export default PosterArt;
