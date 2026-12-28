import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  BookOpen,
  ExternalLink,
  Landmark,
  MapPin,
  Pause,
  Play,
  Utensils,
  X,
} from 'lucide-react';
import { ALL_GUIDE_ITEMS, getGoogleMapsSearchUrl } from '../data/valenciaData';
import { GuideItem } from '../types/guide';
import { GuideVisual } from './GuideVisual';

interface InteractiveMapViewProps {
  currentTrackId?: string;
  isPlaying: boolean;
  onPlayItem: (item: GuideItem) => void;
  onOpenDetail: (item: GuideItem) => void;
}

type MapFilter = 'all' | 'monument' | 'food';

const AREA_PRESETS: { label: string; center: [number, number]; zoom: number }[] = [
  { label: 'Tutta Valencia', center: [39.468, -0.362], zoom: 13 },
  { label: 'Ciutat Vella', center: [39.4754, -0.3768], zoom: 16 },
  { label: 'Città delle Arti', center: [39.457, -0.354], zoom: 15 },
  { label: 'Mare & Cabanyal', center: [39.471, -0.326], zoom: 15 },
  { label: 'Albufera', center: [39.332, -0.33], zoom: 13 },
];

export const InteractiveMapView: React.FC<InteractiveMapViewProps> = ({
  currentTrackId,
  isPlaying,
  onPlayItem,
  onOpenDetail,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const [filter, setFilter] = useState<MapFilter>('all');
  const [selectedItem, setSelectedItem] = useState<GuideItem | null>(
    ALL_GUIDE_ITEMS[0]
  );

  const visibleItems = useMemo(() => {
    if (filter === 'all') return ALL_GUIDE_ITEMS;
    return ALL_GUIDE_ITEMS.filter((item) => item.kind === filter);
  }, [filter]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [39.468, -0.362],
      zoom: 13,
      zoomControl: true,
    });

    const osmLayer = L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }
    );

    let fallbackAdded = false;
    osmLayer.on('tileerror', () => {
      if (fallbackAdded) return;
      fallbackAdded = true;
      map.removeLayer(osmLayer);
      L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, OpenStreetMap',
          maxZoom: 19,
        }
      ).addTo(map);
    });

    osmLayer.addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Sync markers whenever filter, selection, or active playing track changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersLayerRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    visibleItems.forEach((item) => {
      const isMonument = item.kind === 'monument';
      const isSelected = selectedItem?.id === item.id;
      const isCurrentlyPlaying = currentTrackId === item.id && isPlaying;

      const bgColor = isMonument ? '#0369A1' : '#EA580C';
      const ringColor = isCurrentlyPlaying
        ? 'rgba(234,88,12,0.35)'
        : isSelected
        ? 'rgba(24,24,27,0.28)'
        : 'rgba(255,255,255,0.9)';

      const size = isSelected || isCurrentlyPlaying ? 38 : 32;

      const svgGlyph = isMonument
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`;

      const iconHtml = `
        <div style="
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:${bgColor};
          border:2.5px solid #FFFFFF;
          box-shadow:0 0 0 4px ${ringColor}, 0 6px 14px rgba(0,0,0,0.22);
          display:flex;
          align-items:center;
          justify-content:center;
          cursor:pointer;
          transition:transform 0.15s ease;
        ">
          ${svgGlyph}
        </div>
      `;

      const icon = L.divIcon({
        html: iconHtml,
        className: 'valencia-custom-pin',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker(item.coordinates, { icon });
      marker.bindTooltip(item.name, {
        direction: 'top',
        offset: [0, -16],
      });

      marker.on('click', () => {
        setSelectedItem(item);
        map.panTo(item.coordinates, { animate: true });
      });

      marker.addTo(layerGroup);
    });
  }, [visibleItems, selectedItem, currentTrackId, isPlaying]);

  const handleAreaJump = (center: [number, number], zoom: number) => {
    mapInstanceRef.current?.flyTo(center, zoom, { duration: 0.65 });
  };

  const selectedIsPlaying =
    Boolean(selectedItem && currentTrackId === selectedItem.id && isPlaying);
  const selectedIsActive = Boolean(
    selectedItem && currentTrackId === selectedItem.id
  );

  return (
    <section aria-label="Mappa interattiva di Valencia" className="space-y-4">
      {/* Top Map Toolbar */}
      <div className="bg-white rounded-2xl border border-[#E7E2D8] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <div
            className="inline-flex items-center p-1 bg-[#F3EFE6] rounded-xl"
            role="group"
            aria-label="Filtra punti sulla mappa"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#18181B] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              Tutti ({ALL_GUIDE_ITEMS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('monument')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'monument'
                  ? 'bg-white text-[#0369A1] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>Monumenti</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('food')}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'food'
                  ? 'bg-white text-[#C2410C] shadow-xs'
                  : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Dove Mangiare</span>
            </button>
          </div>
        </div>

        {/* Quick Zone Focus */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {AREA_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleAreaJump(preset.center, preset.zoom)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#E7E2D8] bg-[#FBF9F4] hover:bg-[#F3EFE6] text-xs font-medium text-[#18181B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend Bar (Clean unboxed text) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#52525B]">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#0369A1] inline-block border border-white shadow-xs" />
            <span>Monumenti e Tappe Culturali</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] inline-block border border-white shadow-xs" />
            <span>Ristoranti, Tapas e Horchaterías</span>
          </span>
        </div>
        <span>Tocca un marker sulla mappa per ascoltare o aprire la scheda</span>
      </div>

      {/* Map + Selected Card Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          className={`${
            selectedItem ? 'lg:col-span-8' : 'lg:col-span-12'
          } relative rounded-2xl overflow-hidden border border-[#E7E2D8] bg-[#EEF2F5] h-[420px] sm:h-[540px]`}
        >
          <div ref={mapContainerRef} className="w-full h-full" />
        </div>

        {/* Selected Point Card */}
        {selectedItem && (
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#E7E2D8] overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#F3EFE6]">
                <span
                  className={`text-xs font-semibold ${
                    selectedItem.kind === 'monument'
                      ? 'text-[#0369A1]'
                      : 'text-[#C2410C]'
                  }`}
                >
                  {selectedItem.kind === 'monument'
                    ? `Monumento · ${selectedItem.district}`
                    : `${selectedItem.category} · ${selectedItem.district}`}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Chiudi anteprima mappa"
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-[#52525B] hover:bg-[#F3EFE6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <GuideVisual
                item={selectedItem}
                isActive={selectedIsActive}
                isPlaying={selectedIsPlaying}
                onPlayClick={() => onPlayItem(selectedItem)}
                aspectClass="aspect-[16/10]"
              />

              <div className="p-5 space-y-3">
                <h3 className="text-xl font-serif font-semibold text-[#18181B] leading-snug">
                  {selectedItem.name}
                </h3>

                <p className="text-sm text-[#52525B] leading-relaxed">
                  {selectedItem.kind === 'monument'
                    ? selectedItem.shortDescription
                    : `${selectedItem.signatureDish}. ${selectedItem.practicalTip}`}
                </p>

                <div className="text-xs text-[#71717A] flex items-start gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0369A1]" />
                  <span>{selectedItem.address}</span>
                </div>
              </div>
            </div>

            <div className="p-4 pt-3 border-t border-[#F3EFE6] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onPlayItem(selectedItem)}
                className={`flex-1 min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                  selectedIsPlaying
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-[#0369A1] text-white hover:bg-[#075985]'
                }`}
              >
                {selectedIsPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    <span>Pausa</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Ascolta</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onOpenDetail(selectedItem)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#E7E2D8] bg-[#FBF9F4] hover:bg-[#F3EFE6] text-xs font-semibold text-[#18181B] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#0369A1]" />
                <span>Scheda</span>
              </button>

              <a
                href={getGoogleMapsSearchUrl(selectedItem.name, selectedItem.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-[#E7E2D8] bg-white hover:bg-[#F3EFE6] text-xs font-medium text-[#52525B] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                title="Apri su Google Maps"
              >
                <span>Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
};
