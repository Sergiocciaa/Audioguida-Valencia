import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  Footprints,
  Headphones,
  Landmark,
  Pause,
  Play,
  Route,
  Utensils,
} from 'lucide-react';
import {
  ALL_GUIDE_ITEMS,
  ITINERARY_PLANS,
  getGoogleMapsWalkingRouteUrl,
} from '../data/valenciaData';
import { GuideItem, ItineraryDay, ItineraryPlan, TimeSlot } from '../types/guide';

interface ItinerariesViewProps {
  currentTrackId?: string;
  isPlaying: boolean;
  onPlayItem: (item: GuideItem) => void;
  onStartDayTour: (items: GuideItem[]) => void;
  onOpenDetail: (item: GuideItem) => void;
}

const VISITED_STORAGE_KEY = 'valencia_viva_visited_stops_v1';

const TIME_SLOTS_ORDER: TimeSlot[] = [
  'Mattina',
  'Pausa Pranzo',
  'Pomeriggio',
  'Sera / Aperitivo e Cena',
];

function resolveGuideItem(refId: string): GuideItem | undefined {
  return ALL_GUIDE_ITEMS.find((item) => item.id === refId);
}

export const ItinerariesView: React.FC<ItinerariesViewProps> = ({
  currentTrackId,
  isPlaying,
  onPlayItem,
  onStartDayTour,
  onOpenDetail,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<ItineraryPlan['id']>('2-days');
  const [visitedStopIds, setVisitedStopIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(VISITED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(visitedStopIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [visitedStopIds]);

  const activePlan = useMemo(
    () => ITINERARY_PLANS.find((p) => p.id === selectedPlanId) ?? ITINERARY_PLANS[0],
    [selectedPlanId]
  );

  const toggleStopVisited = (stopId: string) => {
    setVisitedStopIds((prev) => ({
      ...prev,
      [stopId]: !prev[stopId],
    }));
  };

  const renderDayCard = (day: ItineraryDay) => {
    const resolvedStops = day.stops
      .map((stop) => ({
        stop,
        item: resolveGuideItem(stop.refId),
      }))
      .filter((entry): entry is { stop: typeof day.stops[number]; item: GuideItem } =>
        Boolean(entry.item)
      );

    const completedCount = resolvedStops.filter(
      ({ stop }) => visitedStopIds[stop.stopId]
    ).length;
    const totalCount = resolvedStops.length;
    const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const mapsRouteUrl = getGoogleMapsWalkingRouteUrl(
      resolvedStops.map(({ item }) => ({
        name: item.name,
        address: item.address,
      }))
    );

    const dayAudioItems = resolvedStops.map(({ item }) => item);

    return (
      <section
        key={`${activePlan.id}-day-${day.dayNumber}`}
        className="bg-white rounded-2xl border border-[#E7E2D8] overflow-hidden"
      >
        {/* Day Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7E2D8] bg-[#FBF9F4]/60 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-[#0369A1] mb-1">
                {day.areaSummary}
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#18181B]">
                {day.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onStartDayTour(dayAudioItems)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Headphones className="w-4 h-4" />
                <span>Avvia Tour Giornaliero</span>
              </button>

              <a
                href={mapsRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#E7E2D8] bg-white hover:bg-[#F3EFE6] text-[#18181B] text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Route className="w-4 h-4 text-[#EA580C]" />
                <span>Apri percorso su Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#52525B]" />
              </a>
            </div>
          </div>

          {/* Day Checklist Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#52525B]">
                Avanzamento giornata
              </span>
              <span className="font-mono tabular-nums text-[#18181B] font-semibold">
                {completedCount} di {totalCount} tappe completate
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EFEAE0] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0369A1] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Vertical Timeline grouped by Time Slot */}
        <div className="p-5 sm:p-6 space-y-8">
          {TIME_SLOTS_ORDER.map((slot) => {
            const slotEntries = resolvedStops.filter(
              ({ stop }) => stop.timeSlot === slot
            );
            if (!slotEntries.length) return null;

            return (
              <div key={slot} className="space-y-4">
                <div className="flex items-center gap-3">
                  <h4 className="text-sm font-semibold text-[#18181B] tracking-tight">
                    {slot}
                  </h4>
                  <div className="h-px flex-1 bg-[#EFEAE0]" />
                </div>

                <div className="relative pl-6 sm:pl-7 space-y-4">
                  {/* Subtle vertical timeline line */}
                  <div
                    className="absolute left-[11px] top-3 bottom-3 w-px bg-[#E7E2D8]"
                    aria-hidden="true"
                  />

                  {slotEntries.map(({ stop, item }) => {
                    const isVisited = Boolean(visitedStopIds[stop.stopId]);
                    const isThisActive = currentTrackId === item.id;
                    const isThisPlaying = isThisActive && isPlaying;
                    const isMonument = item.kind === 'monument';

                    return (
                      <div
                        key={stop.stopId}
                        className={`relative rounded-xl border p-4 transition-all duration-150 ${
                          isThisActive
                            ? 'border-[#0369A1] bg-[#F0F9FF]/60'
                            : isVisited
                            ? 'border-[#E7E2D8] bg-[#FBF9F4]/70'
                            : 'border-[#E7E2D8] bg-white hover:border-[#C9C1B2]'
                        }`}
                      >
                        {/* Timeline node dot */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[22px] sm:-left-[26px] top-5 w-4 h-4 rounded-full border-2 border-white shadow-xs flex items-center justify-center ${
                            isVisited
                              ? 'bg-[#15803D]'
                              : isMonument
                              ? 'bg-[#0369A1]'
                              : 'bg-[#EA580C]'
                          }`}
                        />

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1.5 flex-1 min-w-0">
                            {/* Unboxed metadata row */}
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52525B]">
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                  isMonument ? 'text-[#0369A1]' : 'text-[#C2410C]'
                                }`}
                              >
                                {isMonument ? (
                                  <Landmark className="w-3.5 h-3.5" />
                                ) : (
                                  <Utensils className="w-3.5 h-3.5" />
                                )}
                                {isMonument ? 'Tappa Culturale' : item.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                                <Clock className="w-3 h-3" />
                                {stop.visitDuration}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Footprints className="w-3 h-3" />
                                {stop.walkingFromPrev}
                              </span>
                            </div>

                            <h5
                              className={`text-base sm:text-lg font-serif font-semibold leading-snug ${
                                isVisited
                                  ? 'text-[#52525B] line-through decoration-[#A1A1AA]'
                                  : 'text-[#18181B]'
                              }`}
                            >
                              {item.name}
                            </h5>

                            <p className="text-sm text-[#52525B] leading-relaxed">
                              {stop.note}
                            </p>

                            {item.kind === 'food' && (
                              <p className="text-xs text-[#18181B] pt-0.5">
                                <strong className="font-semibold">Da provare:</strong>{' '}
                                {item.signatureDish} ({item.priceRange})
                              </p>
                            )}
                          </div>

                          {/* Stop interactive actions */}
                          <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2 shrink-0">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onPlayItem(item)}
                                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                                  isThisPlaying
                                    ? 'bg-[#EA580C] text-white'
                                    : 'bg-[#0369A1]/10 text-[#0369A1] hover:bg-[#0369A1] hover:text-white'
                                }`}
                              >
                                {isThisPlaying ? (
                                  <>
                                    <Pause className="w-3.5 h-3.5 fill-current" />
                                    <span>Pausa</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    <span>Ascolta la tappa</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenDetail(item)}
                                aria-label={`Apri scheda di ${item.name}`}
                                className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-white hover:bg-[#F3EFE6] text-xs font-medium text-[#18181B] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <BookOpen className="w-3.5 h-3.5 text-[#52525B]" />
                                <span>Scheda</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleStopVisited(stop.stopId)}
                              aria-pressed={isVisited}
                              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                                isVisited
                                  ? 'bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0]'
                                  : 'bg-[#FBF9F4] text-[#52525B] border border-[#E7E2D8] hover:text-[#18181B]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{isVisited ? 'Visitato' : 'Segna visitato'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-6">
      {/* Prominent 2 / 3 / 4 Days Selector */}
      <div className="bg-white rounded-2xl border border-[#E7E2D8] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#18181B]">
              Itinerari Consigliati
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] mt-1.5 leading-relaxed">
              Percorsi studiati per quartiere senza attraversamenti inutili, con pause
              gastronomiche lungo la strada e checklist salvata sul dispositivo.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Durata itinerario"
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          {ITINERARY_PLANS.map((plan) => {
            const selected = plan.id === selectedPlanId;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  selected
                    ? 'border-[#0369A1] bg-[#EFF6FF]/70 ring-1 ring-[#0369A1]'
                    : 'border-[#E7E2D8] bg-[#FBF9F4] hover:bg-[#F3EFE6]'
                }`}
              >
                <div className="text-xs font-mono tabular-nums text-[#0369A1] font-medium">
                  {plan.daysCount} Giorni · {plan.days.reduce((acc, d) => acc + d.stops.length, 0)} tappe
                </div>
                <div className="text-base font-serif font-semibold text-[#18181B] mt-1">
                  {plan.title}
                </div>
                <div className="text-xs text-[#52525B] mt-1 line-clamp-2">
                  {plan.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#52525B] leading-relaxed border-t border-[#F3EFE6] pt-4">
          {activePlan.description}
        </p>
      </div>

      {/* Day Timelines */}
      <div className="space-y-6">{activePlan.days.map(renderDayCard)}</div>
    </div>
  );
};
