import React from 'react';
import { BookOpen, ExternalLink, MapPin, Utensils } from 'lucide-react';
import { GastronomyVenue } from '../types/guide';
import { getGoogleMapsSearchUrl } from '../data/valenciaData';
import { GuideVisual } from './GuideVisual';

interface FoodCardProps {
  venue: GastronomyVenue;
  isActive: boolean;
  isPlaying: boolean;
  onPlayClick: (venue: GastronomyVenue) => void;
  onOpenDetail: (venue: GastronomyVenue) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  venue,
  isActive,
  isPlaying,
  onPlayClick,
  onOpenDetail,
}) => {
  return (
    <article
      className={`group flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-200 ${
        isActive
          ? 'ring-2 ring-[#EA580C] shadow-md'
          : 'border border-[#E7E2D8] hover:border-[#C9C1B2] hover:shadow-sm'
      }`}
    >
      <GuideVisual
        item={venue}
        isActive={isActive}
        isPlaying={isPlaying}
        onPlayClick={() => onPlayClick(venue)}
        aspectClass="aspect-[4/3]"
      />

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Unboxed metadata with typographic separators */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B] mb-2">
            <span className="font-medium text-[#C2410C]">{venue.category}</span>
            <span aria-hidden="true">·</span>
            <span>{venue.district}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{venue.priceRange}</span>
          </div>

          <h3 className="text-lg font-serif font-semibold text-[#18181B] leading-snug">
            {venue.name}
          </h3>

          <div className="mt-2.5 flex items-start gap-2 text-sm text-[#18181B]">
            <Utensils className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
            <span className="font-medium leading-snug">{venue.signatureDish}</span>
          </div>

          <p className="mt-2 text-xs text-[#52525B] leading-relaxed">
            {venue.practicalTip}
          </p>
        </div>

        <div className="pt-3 border-t border-[#F3EFE6] flex items-center justify-between gap-2">
          <a
            href={getGoogleMapsSearchUrl(venue.name, venue.address)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#52525B] hover:text-[#18181B] hover:bg-[#F3EFE6] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
            <span>Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={() => onOpenDetail(venue)}
            className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#C2410C] hover:bg-[#FFF7ED] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Dettagli e storia</span>
          </button>
        </div>
      </div>
    </article>
  );
};
