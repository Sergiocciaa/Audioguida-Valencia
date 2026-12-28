import React from 'react';
import { BookOpen, Clock, MapPin } from 'lucide-react';
import { Monument } from '../types/guide';
import { GuideVisual } from './GuideVisual';

interface MonumentCardProps {
  monument: Monument;
  isActive: boolean;
  isPlaying: boolean;
  onPlayClick: (monument: Monument) => void;
  onOpenDetail: (monument: Monument) => void;
}

export const MonumentCard: React.FC<MonumentCardProps> = ({
  monument,
  isActive,
  isPlaying,
  onPlayClick,
  onOpenDetail,
}) => {
  return (
    <article
      className={`group flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-200 ${
        isActive
          ? 'ring-2 ring-[#0369A1] shadow-md'
          : 'border border-[#E7E2D8] hover:border-[#C9C1B2] hover:shadow-sm'
      }`}
    >
      <GuideVisual
        item={monument}
        isActive={isActive}
        isPlaying={isPlaying}
        onPlayClick={() => onPlayClick(monument)}
        aspectClass="aspect-[4/3]"
      />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Unboxed clean metadata line (Zero-Pill rule) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B] mb-2">
            <span className="font-medium text-[#0369A1]">{monument.district}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
              <Clock className="w-3 h-3" />
              {monument.visitMinutes} min
            </span>
            {monument.unescoTag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#15803D]">{monument.unescoTag}</span>
              </>
            )}
            {monument.vtcDiscount && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#9A3412]">Tourist Card</span>
              </>
            )}
          </div>

          <h3 className="text-lg font-serif font-semibold text-[#18181B] leading-snug">
            {monument.name}
          </h3>

          <p className="mt-2 text-sm text-[#52525B] leading-relaxed line-clamp-2">
            {monument.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F3EFE6] flex items-center justify-between gap-3">
          <span className="text-xs text-[#71717A] inline-flex items-center gap-1 truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{monument.address.split(',')[0]}</span>
          </span>

          <button
            type="button"
            onClick={() => onOpenDetail(monument)}
            className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0369A1] hover:bg-[#EFF6FF] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Dettagli e testo</span>
          </button>
        </div>
      </div>
    </article>
  );
};
