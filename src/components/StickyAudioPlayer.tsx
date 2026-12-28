import React from 'react';
import { BookOpen, Pause, Play, SkipForward, Square, Volume2 } from 'lucide-react';
import { AudioTrack } from '../types/guide';
import { PlaybackRate } from '../hooks/useSpeechGuide';

interface StickyAudioPlayerProps {
  track: AudioTrack | null;
  isPlaying: boolean;
  isPaused: boolean;
  rate: PlaybackRate;
  queueLength: number;
  queueIndex: number;
  onPlayPause: () => void;
  onStop: () => void;
  onRateChange: (rate: PlaybackRate) => void;
  onOpenTranscript: () => void;
  onNextInQueue: () => void;
}

const RATES: PlaybackRate[] = [0.8, 1, 1.2];

export const StickyAudioPlayer: React.FC<StickyAudioPlayerProps> = ({
  track,
  isPlaying,
  rate,
  queueLength,
  queueIndex,
  onPlayPause,
  onStop,
  onRateChange,
  onOpenTranscript,
  onNextInQueue,
}) => {
  if (!track) return null;

  const hasNextInQueue = queueLength > 1 && queueIndex + 1 < queueLength;

  return (
    <div
      role="region"
      aria-label="Lettore audioguida"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E7E2D8] shadow-[0_-8px_24px_rgba(24,24,27,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4 min-h-[60px]">
        {/* Track Info */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div
            className={`hidden sm:flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${
              track.kind === 'monument'
                ? 'bg-[#0369A1]/10 text-[#0369A1]'
                : 'bg-[#EA580C]/10 text-[#EA580C]'
            }`}
          >
            {isPlaying ? (
              <div className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                <span className="w-[2px] bg-current rounded-full animate-soundbar-1 h-full" />
                <span className="w-[2px] bg-current rounded-full animate-soundbar-2 h-full" />
                <span className="w-[2px] bg-current rounded-full animate-soundbar-3 h-full" />
              </div>
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-[#18181B] truncate">
                {track.title}
              </p>
              {queueLength > 1 && (
                <span className="text-[11px] font-mono tabular-nums text-[#0369A1] whitespace-nowrap shrink-0">
                  {queueIndex + 1}/{queueLength}
                </span>
              )}
            </div>
            <p className="text-xs text-[#52525B] truncate">{track.subtitle}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Play / Pause */}
          <button
            type="button"
            onClick={onPlayPause}
            aria-label={isPlaying ? 'Pausa audioguida' : 'Riprendi audioguida'}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#0369A1] text-white hover:bg-[#075985] active:scale-95 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current translate-x-[1px]" />
            )}
          </button>

          {/* Next in Tour Queue */}
          {hasNextInQueue && (
            <button
              type="button"
              onClick={onNextInQueue}
              aria-label="Tappa successiva del tour"
              title="Tappa successiva"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#F3EFE6] text-[#18181B] hover:bg-[#E7E2D8] transition-colors cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          )}

          {/* Stop */}
          <button
            type="button"
            onClick={onStop}
            aria-label="Ferma audioguida"
            title="Stop"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#52525B] hover:text-[#18181B] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
          >
            <Square className="w-4 h-4 fill-current" />
          </button>

          {/* Speed selector (0.8x, 1x, 1.2x) */}
          <div
            className="hidden sm:flex items-center bg-[#F3EFE6] rounded-lg p-0.5"
            role="group"
            aria-label="Velocità di lettura"
          >
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => onRateChange(r)}
                className={`px-2 py-1.5 min-h-[36px] text-xs font-mono tabular-nums rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  rate === r
                    ? 'bg-white text-[#18181B] font-semibold shadow-xs'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {r}x
              </button>
            ))}
          </div>

          {/* Mobile compact rate cycle button */}
          <button
            type="button"
            onClick={() => {
              const idx = RATES.indexOf(rate);
              onRateChange(RATES[(idx + 1) % RATES.length]);
            }}
            aria-label="Cambia velocità di lettura"
            className="sm:hidden min-w-[44px] min-h-[44px] px-2 flex items-center justify-center rounded-lg bg-[#F3EFE6] text-xs font-mono tabular-nums text-[#18181B] font-medium cursor-pointer"
          >
            {rate}x
          </button>

          {/* Read Transcript Button */}
          <button
            type="button"
            onClick={onOpenTranscript}
            className="min-h-[44px] px-3 sm:px-3.5 flex items-center gap-1.5 rounded-lg border border-[#E7E2D8] bg-white text-[#18181B] hover:bg-[#F3EFE6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#0369A1] shrink-0" />
            <span className="hidden sm:inline">Leggi il testo</span>
            <span className="sm:hidden">Testo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
