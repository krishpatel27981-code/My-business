import { useState } from 'react';
import { CulinaryMotif } from '../data/catalog';

interface CulinaryArtPlateProps {
  name: string;
  origin: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  motif?: CulinaryMotif;
  className?: string;
}

function MotifIllustration({ motif }: { motif?: CulinaryMotif }) {
  switch (motif) {
    case 'kari-ladu':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-800/80" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="138" rx="74" ry="12" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.4" />
          <circle cx="96" cy="108" r="24" fill="#E8C99B" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="144" cy="108" r="24" fill="#E8C99B" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="120" cy="74" r="24" fill="#DFB87A" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.4" />
          <path d="M113 60 C118 55, 124 55, 128 60" stroke="#9A3412" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="115" cy="70" r="1.5" fill="currentColor" />
          <circle cx="126" cy="78" r="1.5" fill="currentColor" />
          <circle cx="91" cy="104" r="1.5" fill="currentColor" />
          <circle cx="149" cy="103" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'barfi':
    case 'koprapak':
    case 'mohanthal':
    case 'halvasan': {
      const fillTone =
        motif === 'koprapak'
          ? '#F6E7B8'
          : motif === 'mohanthal'
            ? '#DDA45B'
            : motif === 'halvasan'
              ? '#B67B49'
              : '#EEDCC1';
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="140" rx="78" ry="12" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
          <rect x="66" y="96" width="50" height="32" rx="3" fill={fillTone} fillOpacity="0.65" stroke="currentColor" strokeWidth="1.4" />
          <rect x="124" y="96" width="50" height="32" rx="3" fill={fillTone} fillOpacity="0.65" stroke="currentColor" strokeWidth="1.4" />
          <rect x="94" y="60" width="52" height="32" rx="3" fill={fillTone} fillOpacity="0.85" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="120" cy="76" rx="7" ry="3.5" transform="rotate(-14 120 76)" fill="#9A3412" fillOpacity="0.45" />
          <circle cx="84" cy="112" r="2" fill="#4D7C0F" fillOpacity="0.65" />
          <circle cx="148" cy="112" r="2" fill="#4D7C0F" fillOpacity="0.65" />
        </svg>
      );
    }
    case 'fruit-salad':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="142" rx="52" ry="9" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
          <path d="M84 56 L94 134 C95 140, 145 140, 146 134 L156 56 Z" fill="#F8E9CD" fillOpacity="0.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="120" cy="56" rx="36" ry="8" fill="#FFFDF8" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="109" cy="54" r="5" fill="#B91C1C" fillOpacity="0.7" />
          <circle cx="125" cy="56" r="4.5" fill="#65A30D" fillOpacity="0.7" />
          <circle cx="134" cy="52" r="4" fill="#D97706" fillOpacity="0.75" />
          <path d="M132 50 L148 34" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'shrikhand':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <path d="M58 92 C58 134, 182 134, 182 92 Z" fill="#D9C3A3" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="120" cy="92" rx="62" ry="15" fill="#F7D674" fillOpacity="0.75" stroke="currentColor" strokeWidth="1.4" />
          <path d="M98 92 Q120 82 142 92" stroke="#9A3412" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="112" cy="89" r="2.2" fill="#65A30D" fillOpacity="0.8" />
          <circle cx="128" cy="94" r="2.2" fill="#9A3412" fillOpacity="0.75" />
          <ellipse cx="120" cy="86" rx="5" ry="2.5" fill="#78350F" fillOpacity="0.55" />
        </svg>
      );
    case 'trirangi-shrikhand':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <path d="M72 62 L82 128 C84 138, 156 138, 158 128 L168 62 Z" stroke="currentColor" strokeWidth="1.4" fill="#FAF6EE" />
          <path d="M79 108 L161 108 L158 128 C156 136, 84 136, 82 128 Z" fill="#A3C48A" fillOpacity="0.6" />
          <path d="M75 84 L165 84 L161 108 L79 108 Z" fill="#F3D9DE" fillOpacity="0.7" />
          <path d="M72 62 L168 62 L165 84 L75 84 Z" fill="#F7D674" fillOpacity="0.7" />
          <ellipse cx="120" cy="62" rx="48" ry="9" fill="#FAE596" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="120" cy="62" r="3" fill="#9A3412" fillOpacity="0.7" />
        </svg>
      );
    case 'kesar-peda':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-800/85" fill="none" aria-hidden="true">
          <ellipse cx="120" cy="138" rx="72" ry="12" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.35" />
          <rect x="64" y="88" width="52" height="28" rx="14" fill="#F3D699" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.4" />
          <rect x="124" y="88" width="52" height="28" rx="14" fill="#F3D699" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.4" />
          <rect x="94" y="60" width="52" height="28" rx="14" fill="#EBC574" fillOpacity="0.65" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="120" cy="74" r="6" stroke="#9A3412" strokeWidth="1.2" />
          <path d="M118 70 L122 78 M124 70 L118 75" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'mix-chavanu':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <path d="M56 98 C56 128, 184 128, 184 98 Z" fill="#D8C3A5" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="120" cy="98" rx="64" ry="11" fill="#F1E1BE" fillOpacity="0.8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M84 92 Q96 76 112 86 Q128 72 146 86 Q158 80 164 92" stroke="#9A3412" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="102" cy="90" rx="5" ry="3" transform="rotate(-18 102 90)" fill="#E7C286" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="138" cy="88" rx="5" ry="3" transform="rotate(22 138 88)" fill="#E7C286" stroke="currentColor" strokeWidth="1" />
          <circle cx="120" cy="86" r="2.2" fill="#4D7C0F" fillOpacity="0.8" />
          <circle cx="92" cy="92" r="2.2" fill="#B45309" fillOpacity="0.7" />
          <circle cx="148" cy="93" r="2.2" fill="#B45309" fillOpacity="0.7" />
        </svg>
      );
    case 'papad-chavanu':
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <path d="M58 102 C58 132, 182 132, 182 102 Z" fill="#D8C3A5" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="120" cy="102" rx="62" ry="11" fill="#F4E6C5" fillOpacity="0.85" stroke="currentColor" strokeWidth="1.4" />
          <polygon points="84,96 104,80 116,94" fill="#F5DFAA" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="116,92 136,74 148,92" fill="#EBD091" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="138,98 158,84 166,99" fill="#F5DFAA" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="104" cy="94" r="1.5" fill="currentColor" />
          <circle cx="132" cy="90" r="1.5" fill="currentColor" />
          <circle cx="122" cy="96" r="2" fill="#4D7C0F" fillOpacity="0.75" />
        </svg>
      );
    case 'festive-hamper':
    default:
      return (
        <svg viewBox="0 0 240 180" className="w-48 h-36 text-amber-900/80" fill="none" aria-hidden="true">
          <rect x="64" y="64" width="112" height="72" rx="4" fill="#EFE4D2" stroke="currentColor" strokeWidth="1.4" />
          <rect x="60" y="54" width="120" height="16" rx="3" fill="#E3D2B7" stroke="currentColor" strokeWidth="1.4" />
          <line x1="120" y1="54" x2="120" y2="136" stroke="#9A3412" strokeWidth="2" />
          <line x1="64" y1="96" x2="176" y2="96" stroke="#9A3412" strokeWidth="1.5" strokeOpacity="0.55" />
          <path d="M120 54 C106 38, 92 48, 108 54 M120 54 C134 38, 148 48, 132 54" stroke="#9A3412" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CulinaryArtPlate({
  name,
  origin,
  image,
  imageFit = 'cover',
  imageBg = 'bg-[#EFEAE1]',
  motif,
  className = '',
}: CulinaryArtPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    const fitClass =
      imageFit === 'contain'
        ? 'h-full w-full object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.03]'
        : 'h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]';

    return (
      <div className={`relative overflow-hidden ${imageBg} ${className}`}>
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={fitClass}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#F2ECE2] px-6 text-center ${className}`}
    >
      <div className="pointer-events-none absolute inset-3 border border-stone-300/60" aria-hidden="true" />
      <MotifIllustration motif={motif} />
      <span className="mt-1 text-[11px] font-medium tracking-wide text-stone-500 uppercase">
        {origin}
      </span>
    </div>
  );
}
