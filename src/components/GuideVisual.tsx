import React, { useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { GuideItem, VisualVariant } from '../types/guide';

interface GuideVisualProps {
  item: GuideItem;
  isActive: boolean;
  isPlaying: boolean;
  onPlayClick: (e: React.MouseEvent) => void;
  aspectClass?: string;
  compact?: boolean;
}

function EditorialIllustration({ variant, kind }: { variant?: VisualVariant; kind: 'monument' | 'food' }) {
  const isFood = kind === 'food';
  const bgGradient = isFood
    ? 'from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA]'
    : 'from-[#EFF6FF] via-[#E0F2FE] to-[#BAE6FD]';

  const renderArtwork = () => {
    switch (variant) {
      case 'serranos':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FBF9F4" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <rect width="320" height="220" fill="url(#skyS)" />
            <circle cx="255" cy="48" r="24" fill="#F97316" fillOpacity="0.28" />
            <path d="M0 185 Q80 175 160 185 T320 182 L320 220 L0 220 Z" fill="#15803D" fillOpacity="0.16" />
            {/* Left Gothic Tower */}
            <rect x="78" y="56" width="54" height="130" fill="#E7D8C1" stroke="#785A3C" strokeWidth="1.5" />
            <path d="M78 56 L78 46 L88 46 L88 56 L99 56 L99 46 L110 46 L110 56 L121 56 L121 46 L132 46 L132 56" fill="#D6C3A5" stroke="#785A3C" strokeWidth="1.5" />
            {/* Center Arch */}
            <rect x="132" y="92" width="56" height="94" fill="#DFCEB4" stroke="#785A3C" strokeWidth="1.5" />
            <path d="M142 186 L142 135 Q160 112 178 135 L178 186 Z" fill="#3B2F2F" fillOpacity="0.72" />
            {/* Right Gothic Tower */}
            <rect x="188" y="56" width="54" height="130" fill="#E7D8C1" stroke="#785A3C" strokeWidth="1.5" />
            <path d="M188 56 L188 46 L198 46 L198 56 L209 56 L209 46 L220 46 L220 56 L231 56 L231 46 L242 46 L242 56" fill="#D6C3A5" stroke="#785A3C" strokeWidth="1.5" />
            <rect x="98" y="88" width="12" height="24" rx="6" fill="#574332" fillOpacity="0.55" />
            <rect x="208" y="88" width="12" height="24" rx="6" fill="#574332" fillOpacity="0.55" />
          </svg>
        );
      case 'carmen':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FBF4EA" />
            <rect x="24" y="46" width="84" height="150" fill="#F4D5B8" stroke="#9A6B4C" strokeWidth="1.5" />
            <rect x="108" y="34" width="102" height="162" fill="#E8EEF2" stroke="#64748B" strokeWidth="1.5" />
            <rect x="210" y="58" width="86" height="138" fill="#FDE68A" fillOpacity="0.55" stroke="#B45309" strokeWidth="1.5" />
            {/* Portal arch */}
            <path d="M134 196 L134 134 Q159 102 184 134 L184 196 Z" fill="#1E293B" fillOpacity="0.78" />
            {/* Street art geometric mural accents */}
            <circle cx="64" cy="115" r="22" fill="#EA580C" fillOpacity="0.65" />
            <circle cx="76" cy="128" r="14" fill="#0369A1" fillOpacity="0.7" />
            <rect x="234" y="90" width="38" height="44" rx="4" fill="#0F766E" fillOpacity="0.28" stroke="#0F766E" strokeWidth="1.2" />
            <circle cx="255" cy="166" r="12" fill="#EA580C" />
            <rect x="253" y="176" width="4" height="20" fill="#57534E" />
          </svg>
        );
      case 'san_nicolas':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#1E293B" />
            <ellipse cx="160" cy="105" rx="130" ry="88" fill="#0369A1" fillOpacity="0.45" stroke="#F59E0B" strokeWidth="2.5" />
            <ellipse cx="160" cy="105" rx="92" ry="60" fill="#F59E0B" fillOpacity="0.22" stroke="#FDE68A" strokeWidth="1.5" />
            <path d="M30 190 Q160 115 290 190" fill="none" stroke="#FBBF24" strokeWidth="2" />
            <path d="M60 40 Q160 95 260 40" fill="none" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="160" cy="105" r="24" fill="#FEF3C7" fillOpacity="0.88" />
            <circle cx="105" cy="95" r="12" fill="#FB923C" fillOpacity="0.75" />
            <circle cx="215" cy="95" r="12" fill="#FB923C" fillOpacity="0.75" />
          </svg>
        );
      case 'turia':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#E0F2FE" />
            <path d="M0 165 Q95 140 185 162 T320 155 L320 220 L0 220 Z" fill="#86EFAC" fillOpacity="0.55" />
            <path d="M0 175 Q110 152 210 176 T320 168 L320 220 L0 220 Z" fill="#15803D" fillOpacity="0.28" />
            {/* Bridge arches */}
            <path d="M30 150 L290 150" stroke="#D6C3A5" strokeWidth="10" />
            <path d="M55 178 Q90 132 125 178" fill="none" stroke="#A89070" strokeWidth="5" />
            <path d="M125 178 Q160 132 195 178" fill="none" stroke="#A89070" strokeWidth="5" />
            <path d="M195 178 Q230 132 265 178" fill="none" stroke="#A89070" strokeWidth="5" />
            {/* Orange & palm trees */}
            <circle cx="62" cy="112" r="22" fill="#16A34A" fillOpacity="0.82" />
            <circle cx="56" cy="108" r="3.5" fill="#F97316" />
            <circle cx="68" cy="116" r="3.5" fill="#F97316" />
            <rect x="60" y="132" width="4" height="24" fill="#78350F" />
            <circle cx="262" cy="106" r="25" fill="#15803D" fillOpacity="0.75" />
            <rect x="260" y="130" width="4" height="28" fill="#78350F" />
          </svg>
        );
      case 'ruzafa':
      case 'colon':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FEF3C7" fillOpacity="0.45" />
            {/* Modernist arches */}
            <rect x="35" y="62" width="250" height="135" rx="6" fill="#FDF8F0" stroke="#B45309" strokeWidth="1.8" />
            <path d="M85 197 L85 108 Q160 36 235 108 L235 197 Z" fill="#0369A1" fillOpacity="0.18" stroke="#0369A1" strokeWidth="2.5" />
            <path d="M105 197 L105 120 Q160 66 215 120 L215 197 Z" fill="#EA580C" fillOpacity="0.18" stroke="#EA580C" strokeWidth="2" />
            <circle cx="160" cy="106" r="18" fill="#F59E0B" fillOpacity="0.45" stroke="#B45309" strokeWidth="1.5" />
            <rect x="52" y="96" width="18" height="36" rx="9" fill="#0369A1" fillOpacity="0.35" />
            <rect x="250" y="96" width="18" height="36" rx="9" fill="#0369A1" fillOpacity="0.35" />
          </svg>
        );
      case 'dos_aguas':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#F5EFE6" />
            <rect x="54" y="28" width="212" height="172" fill="#EFE4D4" stroke="#8C7355" strokeWidth="1.8" />
            {/* Baroque Alabaster Portal */}
            <path d="M116 200 L116 92 Q160 44 204 92 L204 200 Z" fill="#FAF6F0" stroke="#785A3C" strokeWidth="2" />
            <path d="M134 200 L134 128 Q160 105 186 128 L186 200 Z" fill="#3B2F2F" fillOpacity="0.8" />
            <circle cx="160" cy="84" r="13" fill="#D97706" fillOpacity="0.35" stroke="#92400E" strokeWidth="1.5" />
            {/* Azulejo ceramic plates */}
            <circle cx="82" cy="80" r="14" fill="#0369A1" fillOpacity="0.72" stroke="#FBF9F4" strokeWidth="2" />
            <circle cx="238" cy="80" r="14" fill="#0369A1" fillOpacity="0.72" stroke="#FBF9F4" strokeWidth="2" />
          </svg>
        );
      case 'albufera':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="sunsetAlb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FB923C" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <rect width="320" height="220" fill="url(#sunsetAlb)" />
            <circle cx="160" cy="108" r="34" fill="#EA580C" fillOpacity="0.75" />
            <rect x="0" y="130" width="320" height="90" fill="#0369A1" fillOpacity="0.35" />
            <path d="M0 148 L320 148" stroke="#FDE68A" strokeWidth="2" strokeOpacity="0.7" />
            {/* Traditional Albufera boat */}
            <path d="M98 158 L222 158 L200 174 L120 174 Z" fill="#451A03" />
            <line x1="185" y1="158" x2="215" y2="112" stroke="#451A03" strokeWidth="2.5" />
            {/* Reeds */}
            <path d="M26 215 Q34 155 44 126 M40 215 Q48 160 56 135 M278 215 Q268 158 260 128" stroke="#365314" strokeWidth="3" fill="none" />
          </svg>
        );
      case 'bioparc':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#ECFDF5" />
            <circle cx="245" cy="54" r="28" fill="#F59E0B" fillOpacity="0.35" />
            <path d="M0 164 Q105 130 220 156 T320 146 L320 220 L0 220 Z" fill="#65A30D" fillOpacity="0.35" />
            {/* Baobab silhouette */}
            <path d="M128 168 L138 92 Q115 74 96 84 M152 168 L148 90 Q176 70 198 82" stroke="#78350F" strokeWidth="10" strokeLinecap="round" fill="none" />
            <ellipse cx="145" cy="70" rx="68" ry="28" fill="#15803D" fillOpacity="0.72" />
            <ellipse cx="110" cy="82" rx="34" ry="18" fill="#16A34A" fillOpacity="0.72" />
            <ellipse cx="182" cy="82" rx="34" ry="18" fill="#16A34A" fillOpacity="0.72" />
          </svg>
        );
      case 'horchata':
      case 'daniel':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#EFF6FF" />
            {/* Azulejo ceramic tile backdrop */}
            <rect x="20" y="20" width="280" height="180" rx="12" fill="#FFFFFF" stroke="#0369A1" strokeOpacity="0.25" strokeWidth="2" />
            <circle cx="72" cy="64" r="14" fill="#0369A1" fillOpacity="0.2" />
            <circle cx="248" cy="64" r="14" fill="#0369A1" fillOpacity="0.2" />
            {/* Tall Horchata glass */}
            <path d="M122 66 L186 66 L176 178 L132 178 Z" fill="#FBF9F4" stroke="#0369A1" strokeWidth="2.5" />
            <path d="M126 84 L182 84 L174 174 L134 174 Z" fill="#F5EBD6" />
            {/* Fartons */}
            <rect x="195" y="96" width="18" height="82" rx="9" transform="rotate(14 195 96)" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.8" />
            <rect x="218" y="102" width="18" height="78" rx="9" transform="rotate(18 218 102)" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.8" />
          </svg>
        );
      case 'central_bar':
      case 'tapineria':
      case 'montana':
      case 'canalla':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FFF7ED" />
            {/* Ceramic tapas plates */}
            <circle cx="115" cy="112" r="52" fill="#FFFFFF" stroke="#0369A1" strokeWidth="3" />
            <circle cx="115" cy="112" r="38" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx="106" cy="106" r="11" fill="#EA580C" />
            <circle cx="128" cy="116" r="9" fill="#16A34A" />
            <circle cx="114" cy="126" r="7" fill="#CA8A04" />
            {/* Wine glass */}
            <path d="M206 72 L244 72 Q244 118 225 122 Q206 118 206 72 Z" fill="#991B1B" fillOpacity="0.82" stroke="#78350F" strokeWidth="1.8" />
            <line x1="225" y1="122" x2="225" y2="164" stroke="#78350F" strokeWidth="2.5" />
            <line x1="206" y1="164" x2="244" y2="164" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        );
      case 'quart':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#E0F2FE" />
            <circle cx="62" cy="50" r="22" fill="#FB923C" fillOpacity="0.28" />
            <rect x="0" y="182" width="320" height="38" fill="#D6C3A5" fillOpacity="0.35" />
            {/* Twin cylindrical towers (Castel Nuovo inspired) */}
            <rect x="74" y="48" width="58" height="138" rx="18" fill="#DFCEB4" stroke="#785A3C" strokeWidth="1.8" />
            <rect x="188" y="48" width="58" height="138" rx="18" fill="#DFCEB4" stroke="#785A3C" strokeWidth="1.8" />
            <rect x="128" y="84" width="64" height="102" fill="#D6C3A5" stroke="#785A3C" strokeWidth="1.6" />
            {/* Central arch */}
            <path d="M142 186 L142 132 Q160 108 178 132 L178 186 Z" fill="#292524" fillOpacity="0.78" />
            {/* Crenelation & 1808 cannon marks */}
            <path d="M74 52 L246 52" stroke="#785A3C" strokeWidth="2.5" strokeDasharray="8 6" />
            <circle cx="96" cy="112" r="2.2" fill="#57534E" />
            <circle cx="108" cy="126" r="1.8" fill="#57534E" />
            <circle cx="212" cy="108" r="2.2" fill="#57534E" />
            <circle cx="224" cy="134" r="2" fill="#57534E" />
          </svg>
        );
      case 'almoina':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#EFF6FF" />
            {/* Roman columns & sunken glass floor reflection */}
            <rect x="28" y="138" width="264" height="58" rx="4" fill="#0284C7" fillOpacity="0.22" stroke="#0369A1" strokeWidth="1.5" />
            {/* Basilica dome behind */}
            <path d="M108 138 L108 92 Q160 40 212 92 L212 138 Z" fill="#E7D8C1" stroke="#785A3C" strokeWidth="1.6" />
            <ellipse cx="160" cy="68" rx="34" ry="22" fill="#0369A1" fillOpacity="0.82" />
            {/* Classical Roman columns */}
            <rect x="66" y="106" width="12" height="56" fill="#FAF6F0" stroke="#8C7355" strokeWidth="1.5" />
            <rect x="92" y="114" width="12" height="48" fill="#FAF6F0" stroke="#8C7355" strokeWidth="1.5" />
            <rect x="220" y="114" width="12" height="48" fill="#FAF6F0" stroke="#8C7355" strokeWidth="1.5" />
            <rect x="244" y="106" width="12" height="56" fill="#FAF6F0" stroke="#8C7355" strokeWidth="1.5" />
            <line x1="60" y1="164" x2="262" y2="164" stroke="#785A3C" strokeWidth="2" />
          </svg>
        );
      case 'estacion_nord':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FFFBEB" />
            {/* Viennese Secession symmetric facade */}
            <rect x="40" y="54" width="240" height="142" fill="#FEF3C7" stroke="#9A3412" strokeWidth="1.8" />
            <rect x="115" y="34" width="90" height="162" fill="#FDE68A" stroke="#9A3412" strokeWidth="1.8" />
            {/* Main arched entrance & sunburst */}
            <path d="M132 196 L132 126 Q160 92 188 126 L188 196 Z" fill="#0369A1" fillOpacity="0.22" stroke="#0369A1" strokeWidth="2" />
            {/* Ceramic orange motifs */}
            <circle cx="76" cy="108" r="16" fill="#15803D" fillOpacity="0.72" />
            <circle cx="72" cy="104" r="4" fill="#F97316" />
            <circle cx="81" cy="112" r="4" fill="#F97316" />
            <circle cx="244" cy="108" r="16" fill="#15803D" fillOpacity="0.72" />
            <circle cx="240" cy="104" r="4" fill="#F97316" />
            <circle cx="249" cy="112" r="4" fill="#F97316" />
            <circle cx="160" cy="64" r="12" fill="#EA580C" fillOpacity="0.75" stroke="#9A3412" strokeWidth="1.5" />
          </svg>
        );
      case 'plaza_redonda':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FBF4EA" />
            {/* Concentric circular courtyard */}
            <circle cx="160" cy="110" r="88" fill="#E7D8C1" stroke="#785A3C" strokeWidth="2" />
            <circle cx="160" cy="110" r="64" fill="#FBF9F4" stroke="#B45309" strokeWidth="1.8" strokeDasharray="8 6" />
            <circle cx="160" cy="110" r="34" fill="#BAE6FD" fillOpacity="0.55" stroke="#0369A1" strokeWidth="2" />
            <circle cx="160" cy="110" r="10" fill="#EA580C" fillOpacity="0.78" />
            {/* Four axial passageways */}
            <rect x="152" y="14" width="16" height="22" fill="#292524" fillOpacity="0.55" />
            <rect x="152" y="184" width="16" height="22" fill="#292524" fillOpacity="0.55" />
            <rect x="64" y="102" width="22" height="16" fill="#292524" fillOpacity="0.55" />
            <rect x="234" y="102" width="22" height="16" fill="#292524" fillOpacity="0.55" />
          </svg>
        );
      case 'bellas_artes':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#E0F2FE" />
            {/* Glazed Valencian cobalt dome */}
            <path d="M112 96 Q160 22 208 96 Z" fill="#0369A1" stroke="#0C4A6E" strokeWidth="1.8" />
            <rect x="156" y="34" width="8" height="14" fill="#F59E0B" />
            <rect x="46" y="96" width="228" height="98" fill="#FAF6F0" stroke="#8C7355" strokeWidth="1.8" />
            {/* Classical portico */}
            <rect x="70" y="114" width="12" height="80" fill="#E7D8C1" stroke="#8C7355" strokeWidth="1.2" />
            <rect x="112" y="114" width="12" height="80" fill="#E7D8C1" stroke="#8C7355" strokeWidth="1.2" />
            <rect x="196" y="114" width="12" height="80" fill="#E7D8C1" stroke="#8C7355" strokeWidth="1.2" />
            <rect x="238" y="114" width="12" height="80" fill="#E7D8C1" stroke="#8C7355" strokeWidth="1.2" />
            <path d="M142 194 L142 138 Q160 116 178 138 L178 194 Z" fill="#1E293B" fillOpacity="0.72" />
          </svg>
        );
      case 'fallero':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FFF7ED" />
            {/* Cremà flames */}
            <path d="M88 195 Q110 85 160 44 Q210 85 232 195 Z" fill="#FB923C" fillOpacity="0.4" />
            <path d="M112 195 Q130 112 160 76 Q190 112 208 195 Z" fill="#EA580C" fillOpacity="0.6" />
            {/* Stylized sculptural ninot silhouette */}
            <circle cx="160" cy="112" r="22" fill="#FEF3C7" stroke="#9A3412" strokeWidth="2" />
            <path d="M132 184 L142 136 L178 136 L188 184 Z" fill="#0369A1" stroke="#0C4A6E" strokeWidth="1.8" />
            <rect x="120" y="184" width="80" height="14" rx="4" fill="#78350F" />
          </svg>
        );
      case 'ayuntamiento':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#EFF6FF" />
            {/* Mascletà daylight smoke plumes */}
            <circle cx="88" cy="46" r="20" fill="#FDBA74" fillOpacity="0.55" />
            <circle cx="122" cy="36" r="16" fill="#93C5FD" fillOpacity="0.65" />
            <circle cx="232" cy="48" r="22" fill="#FDBA74" fillOpacity="0.55" />
            {/* Monumental Town Hall facade */}
            <rect x="34" y="72" width="252" height="124" fill="#F5EFE6" stroke="#785A3C" strokeWidth="1.8" />
            <rect x="130" y="42" width="60" height="30" fill="#E7D8C1" stroke="#785A3C" strokeWidth="1.6" />
            <circle cx="160" cy="57" r="8" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.8" />
            {/* Famous Balcony */}
            <rect x="118" y="114" width="84" height="16" rx="2" fill="#EA580C" fillOpacity="0.22" stroke="#9A3412" strokeWidth="1.5" />
            <path d="M142 196 L142 146 Q160 128 178 146 L178 196 Z" fill="#3B2F2F" fillOpacity="0.72" />
          </svg>
        );
      case 'hortensia':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#F5F3FF" />
            {/* 17th century stone archway framing contemporary sculpture */}
            <rect x="36" y="30" width="248" height="166" fill="#FAF6F0" stroke="#785A3C" strokeWidth="1.8" />
            <path d="M96 196 L96 102 Q160 48 224 102 L224 196 Z" fill="#1E293B" fillOpacity="0.88" />
            {/* Contemporary glowing sphere sculpture */}
            <circle cx="160" cy="128" r="32" fill="#EA580C" fillOpacity="0.82" />
            <circle cx="148" cy="116" r="10" fill="#FDE68A" fillOpacity="0.65" />
            <rect x="136" y="168" width="48" height="28" fill="#E7D8C1" />
          </svg>
        );
      case 'cafe_madrid':
      case 'agua_valencia':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FFFBEB" />
            <rect x="28" y="24" width="264" height="172" rx="10" fill="#FEF3C7" fillOpacity="0.45" stroke="#B45309" strokeOpacity="0.3" strokeWidth="1.8" />
            {/* Pitcher & cocktail glass */}
            <path d="M116 62 L182 62 L172 168 L126 168 Z" fill="#F97316" fillOpacity="0.76" stroke="#9A3412" strokeWidth="2" />
            <circle cx="150" cy="96" r="16" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
            <circle cx="216" cy="84" r="24" fill="#F97316" />
            <path d="M216 60 Q226 50 236 58" stroke="#15803D" strokeWidth="3" fill="none" />
          </svg>
        );
      case 'maritima':
      case 'veles_vents':
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#E0F2FE" />
            {/* Mediterranean sea */}
            <rect x="0" y="152" width="320" height="68" fill="#0369A1" fillOpacity="0.58" />
            <path d="M0 168 Q80 158 160 168 T320 165" stroke="#BAE6FD" strokeWidth="2" fill="none" />
            {/* Chipperfield stacked white cantilevered decks */}
            <rect x="44" y="54" width="184" height="18" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="1.5" />
            <rect x="74" y="84" width="194" height="18" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="1.5" />
            <rect x="52" y="114" width="190" height="18" fill="#FFFFFF" stroke="#0C4A6E" strokeWidth="1.5" />
            <rect x="86" y="72" width="94" height="12" fill="#0EA5E9" fillOpacity="0.35" />
            <rect x="96" y="102" width="102" height="12" fill="#0EA5E9" fillOpacity="0.35" />
            {/* Sailboat */}
            <path d="M258 148 L280 148 L266 104 Z" fill="#FFFFFF" stroke="#EA580C" strokeWidth="1.5" />
          </svg>
        );
      case 'pepica':
      case 'nouraco':
      default:
        return (
          <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
            <rect width="320" height="220" fill="#FFF7ED" />
            <circle cx="160" cy="112" r="64" fill="#292524" />
            <circle cx="160" cy="112" r="56" fill="#F59E0B" />
            <circle cx="138" cy="100" r="10" fill="#B91C1C" />
            <circle cx="180" cy="118" r="11" fill="#15803D" />
            <circle cx="164" cy="92" r="8" fill="#FEF3C7" />
            <circle cx="144" cy="130" r="9" fill="#EA580C" />
            <path d="M84 112 L96 112 M224 112 L236 112" stroke="#292524" strokeWidth="5" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div className={`w-full h-full bg-gradient-to-br ${bgGradient} relative overflow-hidden`}>
      {renderArtwork()}
    </div>
  );
}

export const GuideVisual: React.FC<GuideVisualProps> = ({
  item,
  isActive,
  isPlaying,
  onPlayClick,
  aspectClass = 'aspect-[4/3]',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const hasPhoto = Boolean(item.imageSrc && !imgError);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${isPlaying ? 'Metti in pausa' : 'Ascolta audioguida di'} ${item.name}`}
      onClick={onPlayClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlayClick(e as unknown as React.MouseEvent);
        }
      }}
      className={`group relative w-full ${aspectClass} overflow-hidden bg-[#EFEAE0] cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]`}
    >
      {hasPhoto ? (
        <img
          src={item.imageSrc}
          alt={item.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <EditorialIllustration variant={item.svgVariant} kind={item.kind} />
        </div>
      )}

      {/* Measured contrast scrim for legibility */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          isActive
            ? 'bg-gradient-to-t from-black/75 via-black/25 to-black/15'
            : 'bg-gradient-to-t from-black/65 via-black/15 to-transparent group-hover:from-black/75'
        }`}
      />

      {/* Active soundwave indicator on image */}
      {isActive && (
        <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#18181B]/85 backdrop-blur-sm text-white text-xs font-medium">
          <div className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
            <span className={`w-[2.5px] bg-[#FB923C] rounded-full ${isPlaying ? 'animate-soundbar-1 h-full' : 'h-1.5'}`} />
            <span className={`w-[2.5px] bg-[#FB923C] rounded-full ${isPlaying ? 'animate-soundbar-2 h-full' : 'h-2.5'}`} />
            <span className={`w-[2.5px] bg-[#FB923C] rounded-full ${isPlaying ? 'animate-soundbar-3 h-full' : 'h-2'}`} />
            <span className={`w-[2.5px] bg-[#FB923C] rounded-full ${isPlaying ? 'animate-soundbar-4 h-full' : 'h-1'}`} />
          </div>
          <span className="whitespace-nowrap">
            {isPlaying ? 'In ascolto' : 'In pausa'}
          </span>
        </div>
      )}

      {/* Prominent Play / Pause Button Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`flex items-center justify-center rounded-full shadow-lg transition-all duration-200 ${
            compact ? 'w-11 h-11' : 'w-13 h-13'
          } ${
            isActive
              ? 'bg-[#EA580C] text-white scale-100 ring-4 ring-white/30'
              : 'bg-white/95 text-[#18181B] group-hover:bg-[#0369A1] group-hover:text-white group-hover:scale-105'
          }`}
        >
          {isPlaying ? (
            <Pause className={compact ? 'w-4 h-4 fill-current' : 'w-5 h-5 fill-current'} />
          ) : (
            <Play className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} fill-current translate-x-[1px]`} />
          )}
        </div>
      </div>

      {/* Bottom quick hint */}
      {!compact && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white/95 text-xs font-medium pointer-events-none">
          <span className="inline-flex items-center gap-1.5 drop-shadow-sm">
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span>{isPlaying ? 'Tocca per mettere in pausa' : 'Tocca la foto per ascoltare'}</span>
          </span>
        </div>
      )}
    </div>
  );
};
