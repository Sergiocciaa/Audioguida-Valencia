import React, { useEffect } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  Pause,
  Play,
  Utensils,
  X,
} from 'lucide-react';
import { GastronomyVenue, GuideItem } from '../types/guide';
import { GASTRONOMY_VENUES, getGoogleMapsSearchUrl } from '../data/valenciaData';
import { splitSentences } from '../hooks/useSpeechGuide';
import { GuideVisual } from './GuideVisual';

interface GuideDetailModalProps {
  item: GuideItem | null;
  currentTrackId?: string;
  isPlaying: boolean;
  activeSentenceIndex: number;
  onClose: () => void;
  onPlayItem: (item: GuideItem) => void;
  onSelectFoodItem: (venue: GastronomyVenue) => void;
}

export const GuideDetailModal: React.FC<GuideDetailModalProps> = ({
  item,
  currentTrackId,
  isPlaying,
  activeSentenceIndex,
  onClose,
  onPlayItem,
  onSelectFoodItem,
}) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const isThisActive = currentTrackId === item.id;
  const isThisPlaying = isThisActive && isPlaying;
  const sentences = splitSentences(item.audioScript);

  // Nearby gastronomy spots for monuments ("Pausa golosa nelle vicinanze")
  const nearbyVenues: GastronomyVenue[] =
    item.kind === 'monument'
      ? (() => {
          const matchedById = item.nearbyFoodIds
            .map((id) => GASTRONOMY_VENUES.find((v) => v.id === id))
            .filter((v): v is GastronomyVenue => Boolean(v));
          if (matchedById.length > 0) return matchedById.slice(0, 2);
          return GASTRONOMY_VENUES.filter((v) => v.district === item.district).slice(0, 2);
        })()
      : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[90vh] flex flex-col bg-[#FBF9F4] rounded-t-3xl sm:rounded-2xl border border-[#E7E2D8] shadow-2xl overflow-hidden"
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-[#FBF9F4]">
          <div className="w-10 h-1 rounded-full bg-[#D6CEBE]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#E7E2D8] bg-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B] mb-1">
              <span>{item.kind === 'monument' ? 'Monumento' : item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.district}</span>
              {item.kind === 'monument' ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{item.visitMinutes} min</span>
                  {item.unescoTag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#15803D]">{item.unescoTag}</span>
                    </>
                  )}
                </>
              ) : (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{item.priceRange}</span>
                </>
              )}
            </div>
            <h2
              id="modal-title"
              className="text-xl sm:text-2xl font-serif font-semibold text-[#18181B] leading-tight"
            >
              {item.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#52525B] hover:text-[#18181B] hover:bg-[#F3EFE6] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {/* Hero visual */}
          <div className="rounded-xl overflow-hidden border border-[#E7E2D8]">
            <GuideVisual
              item={item}
              isActive={isThisActive}
              isPlaying={isThisPlaying}
              onPlayClick={() => onPlayItem(item)}
              aspectClass="aspect-[16/9]"
            />
          </div>

          {/* Primary Actions Strip */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onPlayItem(item)}
              className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isThisPlaying
                  ? 'bg-[#EA580C] text-white hover:bg-[#C2410C]'
                  : 'bg-[#0369A1] text-white hover:bg-[#075985]'
              }`}
            >
              {isThisPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Metti in pausa</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isThisActive ? 'Riprendi ascolto' : 'Ascolta audioguida'}</span>
                </>
              )}
            </button>

            <a
              href={getGoogleMapsSearchUrl(item.name, item.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium border border-[#E7E2D8] bg-white text-[#18181B] hover:bg-[#F3EFE6] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <MapPin className="w-4 h-4 text-[#0369A1]" />
              <span>Apri su Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#52525B]" />
            </a>
          </div>

          {/* Address / Practical Info */}
          <div className="bg-white rounded-xl border border-[#E7E2D8] p-4 space-y-2 text-sm">
            <div className="flex items-start gap-2.5 text-[#52525B]">
              <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
              <span>{item.address}</span>
            </div>
            {item.kind === 'monument' ? (
              <div className="space-y-1.5">
                <div className="flex items-start gap-2.5 text-[#52525B]">
                  <Clock className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
                  <span>Tempo di visita consigliato: {item.visitMinutes} minuti</span>
                </div>
                {item.vtcDiscount && (
                  <p className="text-xs text-[#9A3412] pt-1 border-t border-[#F3EFE6]">
                    <strong className="font-semibold">Valencia Tourist Card:</strong> ingresso gratuito o riduzione dedicata nei musei e monumenti convenzionati.
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="flex items-start gap-2.5 text-[#18181B]">
                  <Utensils className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold">Piatto simbolo:</strong> {item.signatureDish}
                  </span>
                </div>
                <p className="text-[#52525B] pt-1 border-t border-[#F3EFE6]">
                  <strong className="font-medium text-[#18181B]">Consiglio pratico:</strong>{' '}
                  {item.practicalTip}
                </p>
              </>
            )}
          </div>

          {/* Synchronized Transcript */}
          <section aria-label="Trascrizione audioguida" className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#E7E2D8] pb-2">
              <h3 className="text-base font-serif font-semibold text-[#18181B]">
                Trascrizione dell audioguida
              </h3>
              {isThisActive && (
                <span className="text-xs font-mono tabular-nums text-[#0369A1]">
                  Frase {activeSentenceIndex + 1} / {sentences.length}
                </span>
              )}
            </div>
            <p className="text-[15px] sm:text-base leading-[1.75] text-[#27272A] max-w-prose">
              {sentences.map((sentence, idx) => {
                const isCurrent = isThisActive && idx === activeSentenceIndex;
                return (
                  <span
                    key={idx}
                    className={`transition-colors duration-200 ${
                      isCurrent
                        ? 'bg-[#0369A1]/12 text-[#0C4A6E] rounded px-1 -mx-1 font-medium'
                        : ''
                    }`}
                  >
                    {sentence}{' '}
                  </span>
                );
              })}
            </p>
          </section>

          {/* Smart Link: "Pausa golosa nelle vicinanze" for monuments */}
          {item.kind === 'monument' && nearbyVenues.length > 0 && (
            <section
              aria-label="Pausa golosa nelle vicinanze"
              className="pt-2 border-t border-[#E7E2D8] space-y-3"
            >
              <div>
                <h3 className="text-base font-serif font-semibold text-[#18181B]">
                  Pausa golosa nelle vicinanze
                </h3>
                <p className="text-xs text-[#52525B] mt-0.5">
                  Indirizzi consigliati in zona {item.district} o lungo il percorso
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {nearbyVenues.map((venue) => {
                  const isVenueActive = currentTrackId === venue.id;
                  const isVenuePlaying = isVenueActive && isPlaying;
                  return (
                    <div
                      key={venue.id}
                      className="bg-white rounded-xl border border-[#E7E2D8] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs text-[#52525B] flex items-center gap-1.5">
                          <span>{venue.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{venue.priceRange}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectFoodItem(venue)}
                          className="text-left text-sm font-semibold text-[#18181B] hover:text-[#0369A1] mt-1 transition-colors cursor-pointer"
                        >
                          {venue.name}
                        </button>
                        <p className="text-xs text-[#52525B] mt-1 line-clamp-2">
                          {venue.signatureDish}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-[#F3EFE6]">
                        <button
                          type="button"
                          onClick={() => onPlayItem(venue)}
                          className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isVenuePlaying
                              ? 'bg-[#EA580C] text-white'
                              : 'bg-[#FFF7ED] text-[#C2410C] hover:bg-[#FFEDD5]'
                          }`}
                        >
                          {isVenuePlaying ? (
                            <Pause className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current" />
                          )}
                          <span>{isVenuePlaying ? 'Pausa' : 'Ascolta'}</span>
                        </button>
                        <a
                          href={getGoogleMapsSearchUrl(venue.name, venue.address)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-[#52525B] hover:text-[#18181B] hover:bg-[#F3EFE6] inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Maps</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
