import { useMemo, useState } from 'react';
import {
  Compass,
  Landmark,
  Map as MapIcon,
  Play,
  Route,
  Search,
  Utensils,
  X,
} from 'lucide-react';
import { FoodCard } from './components/FoodCard';
import { GuideDetailModal } from './components/GuideDetailModal';
import { InteractiveMapView } from './components/InteractiveMapView';
import { ItinerariesView } from './components/ItinerariesView';
import { MonumentCard } from './components/MonumentCard';
import { StickyAudioPlayer } from './components/StickyAudioPlayer';
import { GUIDE_IMAGES } from './assets/guideImages';
import {
  DISTRICTS,
  FOOD_CATEGORIES,
  GASTRONOMY_VENUES,
  MONUMENTS,
  VALENCIA_PRACTICAL_TIPS,
} from './data/valenciaData';
import { useSpeechGuide } from './hooks/useSpeechGuide';
import { DistrictName, FoodCategory, GuideItem } from './types/guide';

type MainTab = 'monuments' | 'food' | 'map' | 'itineraries';

const TABS: { id: MainTab; label: string; shortLabel: string; icon: typeof Landmark }[] = [
  { id: 'monuments', label: 'Monumenti & Tappe', shortLabel: 'Monumenti', icon: Landmark },
  { id: 'food', label: 'Dove Mangiare', shortLabel: 'Mangiare', icon: Utensils },
  { id: 'map', label: 'Mappa', shortLabel: 'Mappa', icon: MapIcon },
  { id: 'itineraries', label: 'Itinerari', shortLabel: 'Itinerari', icon: Route },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTab>('monuments');

  // Monuments filters
  const [monumentSearch, setMonumentSearch] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictName | 'Tutte'>('Tutte');

  // Gastronomy filters
  const [foodSearch, setFoodSearch] = useState('');
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<FoodCategory | 'Tutte'>('Tutte');
  const [selectedFoodDistrict, setSelectedFoodDistrict] = useState<DistrictName | 'Tutte'>('Tutte');

  // Detail / Transcription modal
  const [modalItem, setModalItem] = useState<GuideItem | null>(null);

  const {
    currentTrack,
    isPlaying,
    isPaused,
    rate,
    activeSentenceIndex,
    queue,
    queueIndex,
    ttsSupported,
    playItem,
    toggleItem,
    startTourQueue,
    nextInQueue,
    pause,
    resume,
    stop,
    setRate,
  } = useSpeechGuide();

  const filteredMonuments = useMemo(() => {
    const q = monumentSearch.trim().toLowerCase();
    return MONUMENTS.filter((m) => {
      const matchesDistrict = selectedDistrict === 'Tutte' || m.district === selectedDistrict;
      if (!matchesDistrict) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.district.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [monumentSearch, selectedDistrict]);

  const filteredVenues = useMemo(() => {
    const q = foodSearch.trim().toLowerCase();
    return GASTRONOMY_VENUES.filter((v) => {
      const matchesCategory =
        selectedFoodCategory === 'Tutte' || v.category === selectedFoodCategory;
      const matchesDistrict =
        selectedFoodDistrict === 'Tutte' || v.district === selectedFoodDistrict;
      if (!matchesCategory || !matchesDistrict) return false;
      if (!q) return true;
      return (
        v.name.toLowerCase().includes(q) ||
        v.signatureDish.toLowerCase().includes(q) ||
        v.district.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      );
    });
  }, [foodSearch, selectedFoodCategory, selectedFoodDistrict]);

  const handleOpenTranscriptFromPlayer = () => {
    if (currentTrack?.item) {
      setModalItem(currentTrack.item);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#FBF9F4] text-[#18181B] ${
        currentTrack ? 'pb-24' : 'pb-12'
      }`}
    >
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF9F4]/95 backdrop-blur-md border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('monuments')}
            className="text-xl font-serif font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Valencia Viva
          </button>

          {/* Zone 2: 4 clean single-line navigation tabs (desktop) */}
          <nav
            aria-label="Navigazione principale"
            className="hidden md:flex items-center gap-6"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#0369A1] font-semibold'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0369A1] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('itineraries')}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Pianifica Giorni</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6 sm:space-y-8">
        {/* Editorial Hero Banner */}
        <section className="bg-white rounded-2xl border border-[#E7E2D8] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="text-xs font-medium text-[#0369A1]">
                  Audioguida Turistica Multimediale · Italiano
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-serif font-semibold text-[#18181B] leading-[1.12] [text-wrap:balance]">
                  Ascolta Valencia passo dopo passo, tra gotico, mare e aranceti
                </h1>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
                  Tocca la foto di qualsiasi monumento o locale tipico per avviare la
                  narrazione vocale in italiano mentre passeggi tra i quartieri della città.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => playItem(MONUMENTS[0])}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Inizia dalla Cattedrale</span>
                </button>

                <div className="text-xs text-[#52525B] flex flex-wrap items-center gap-2">
                  <span className="font-mono tabular-nums text-[#18181B] font-medium">
                    {MONUMENTS.length} tappe
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#18181B] font-medium">
                    {GASTRONOMY_VENUES.length} locali
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Patrimonio UNESCO & Itinerari 2, 3 e 4 giorni</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[200px] sm:min-h-[240px] lg:min-h-full bg-[#E0F2FE]">
              <img
                src={GUIDE_IMAGES.artsSciences}
                alt="Città delle Arti e delle Scienze di Valencia al tramonto"
                referrerPolicy="no-referrer"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-white/15 lg:to-transparent" />
            </div>
          </div>
        </section>

        {/* Warning notice only if browser lacks Web Speech API */}
        {!ttsSupported && (
          <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] px-4 py-3 text-xs sm:text-sm text-[#9A3412]">
            Il browser corrente non supporta la sintesi vocale Web Speech API: puoi comunque
            leggere tutte le trascrizioni complete cliccando su Dettagli o Testo.
          </div>
        )}

        {/* Mobile & Quick Section Navigation Strip (scrolls cleanly with content) */}
        <div
          role="tablist"
          aria-label="Sezioni della guida"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-1.5 rounded-2xl border border-[#E7E2D8] md:hidden"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0369A1] text-white shadow-xs'
                    : 'text-[#52525B] hover:bg-[#F3EFE6] hover:text-[#18181B]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MONUMENTS & LANDMARKS */}
        {activeTab === 'monuments' && (
          <section aria-label="Monumenti e tappe di Valencia" className="space-y-6">
            {/* Search & District Filter Bar */}
            <div className="bg-white rounded-2xl border border-[#E7E2D8] p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#18181B]">
                    Monumenti & Tappe
                  </h2>
                  <p className="text-xs sm:text-sm text-[#52525B] mt-0.5">
                    {filteredMonuments.length} luoghi disponibili · tocca un immagine per
                    ascoltare la guida
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={monumentSearch}
                    onChange={(e) => setMonumentSearch(e.target.value)}
                    placeholder="Cerca monumento o quartiere..."
                    aria-label="Cerca monumento o quartiere"
                    className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-xl border border-[#E7E2D8] bg-[#FBF9F4] text-sm text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#0369A1] focus:bg-white transition-colors"
                  />
                  {monumentSearch && (
                    <button
                      type="button"
                      onClick={() => setMonumentSearch('')}
                      aria-label="Cancella ricerca"
                      className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#18181B] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* District Filter Buttons */}
              <div
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
                role="group"
                aria-label="Filtra per quartiere"
              >
                <button
                  type="button"
                  onClick={() => setSelectedDistrict('Tutte')}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedDistrict === 'Tutte'
                      ? 'bg-[#0369A1] text-white'
                      : 'bg-[#F3EFE6] text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  Tutti i quartieri
                </button>
                {DISTRICTS.map((district) => (
                  <button
                    key={district}
                    type="button"
                    onClick={() => setSelectedDistrict(district)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedDistrict === district
                        ? 'bg-[#0369A1] text-white'
                        : 'bg-[#F3EFE6] text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {district}
                  </button>
                ))}
              </div>
            </div>

            {filteredMonuments.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E7E2D8] p-10 text-center space-y-3">
                <p className="text-base font-serif font-medium text-[#18181B]">
                  Nessun monumento corrisponde alla tua ricerca.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMonumentSearch('');
                    setSelectedDistrict('Tutte');
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0369A1] text-white text-xs font-semibold cursor-pointer"
                >
                  Mostra tutte le tappe
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredMonuments.map((monument) => {
                  const isActive = currentTrack?.id === monument.id;
                  return (
                    <MonumentCard
                      key={monument.id}
                      monument={monument}
                      isActive={isActive}
                      isPlaying={isActive && isPlaying}
                      onPlayClick={toggleItem}
                      onOpenDetail={setModalItem}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: GASTRONOMY ("Dove Mangiare") */}
        {activeTab === 'food' && (
          <section aria-label="Dove Mangiare a Valencia" className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E7E2D8] p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#18181B]">
                    Dove Mangiare a Valencia
                  </h2>
                  <p className="text-xs sm:text-sm text-[#52525B] mt-0.5">
                    {filteredVenues.length} indirizzi autentici tra paella a legna, mercati e
                    horchaterías
                  </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={foodSearch}
                    onChange={(e) => setFoodSearch(e.target.value)}
                    placeholder="Cerca locale, paella o piatto..."
                    aria-label="Cerca locale o piatto tipico"
                    className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-xl border border-[#E7E2D8] bg-[#FBF9F4] text-sm text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:bg-white transition-colors"
                  />
                  {foodSearch && (
                    <button
                      type="button"
                      onClick={() => setFoodSearch('')}
                      aria-label="Cancella ricerca gastronomia"
                      className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-[#71717A] hover:text-[#18181B] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filter */}
              <div className="space-y-2.5">
                <div
                  className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
                  role="group"
                  aria-label="Filtra per categoria gastronomica"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedFoodCategory('Tutte')}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedFoodCategory === 'Tutte'
                        ? 'bg-[#EA580C] text-white'
                        : 'bg-[#F3EFE6] text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    Tutte le categorie
                  </button>
                  {FOOD_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedFoodCategory(category)}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedFoodCategory === category
                          ? 'bg-[#EA580C] text-white'
                          : 'bg-[#F3EFE6] text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* District Filter */}
                <div
                  className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
                  role="group"
                  aria-label="Filtra locali per quartiere"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedFoodDistrict('Tutte')}
                    className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedFoodDistrict === 'Tutte'
                        ? 'border-[#18181B] bg-[#18181B] text-white'
                        : 'border-[#E7E2D8] bg-[#FBF9F4] text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    Tutte le zone
                  </button>
                  {DISTRICTS.filter((d) =>
                    GASTRONOMY_VENUES.some((v) => v.district === d)
                  ).map((district) => (
                    <button
                      key={district}
                      type="button"
                      onClick={() => setSelectedFoodDistrict(district)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedFoodDistrict === district
                          ? 'border-[#18181B] bg-[#18181B] text-white'
                          : 'border-[#E7E2D8] bg-[#FBF9F4] text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {district}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredVenues.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E7E2D8] p-10 text-center space-y-3">
                <p className="text-base font-serif font-medium text-[#18181B]">
                  Nessun locale trovato con questi filtri.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFoodSearch('');
                    setSelectedFoodCategory('Tutte');
                    setSelectedFoodDistrict('Tutte');
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EA580C] text-white text-xs font-semibold cursor-pointer"
                >
                  Ripristina filtri
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredVenues.map((venue) => {
                  const isActive = currentTrack?.id === venue.id;
                  return (
                    <FoodCard
                      key={venue.id}
                      venue={venue}
                      isActive={isActive}
                      isPlaying={isActive && isPlaying}
                      onPlayClick={toggleItem}
                      onOpenDetail={setModalItem}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: INTERACTIVE MAP */}
        {activeTab === 'map' && (
          <InteractiveMapView
            currentTrackId={currentTrack?.id}
            isPlaying={isPlaying}
            onPlayItem={toggleItem}
            onOpenDetail={setModalItem}
          />
        )}

        {/* TAB 4: RECOMMENDED ITINERARIES (2, 3, 4 DAYS) */}
        {activeTab === 'itineraries' && (
          <ItinerariesView
            currentTrackId={currentTrack?.id}
            isPlaying={isPlaying}
            onPlayItem={toggleItem}
            onStartDayTour={startTourQueue}
            onOpenDetail={setModalItem}
          />
        )}
        {/* Compact Official Guide Practical Tips */}
        <section
          aria-label="Consigli pratici su Valencia"
          className="bg-white rounded-2xl border border-[#E7E2D8] p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#F3EFE6] pb-3">
            <h2 className="text-lg font-serif font-semibold text-[#18181B]">
              Muoversi e vivere Valencia in modo sostenibile
            </h2>
            <span className="text-xs text-[#52525B]">
              Capitale Verde Europea 2024 · Capitale Mondiale del Design
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {VALENCIA_PRACTICAL_TIPS.map((tip) => (
              <div key={tip.id} className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#0369A1]">{tip.title}</h3>
                <p className="text-xs text-[#52525B] leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 pb-4 border-t border-[#E7E2D8] mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#71717A]">
        <span>Valencia Viva · Audioguida culturale e gastronomica della città</span>
        <span>Sintesi vocale italiana integrata (it-IT)</span>
      </footer>

      {/* Sticky Bottom Audio Player */}
      <StickyAudioPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        isPaused={isPaused}
        rate={rate}
        queueLength={queue.length}
        queueIndex={queueIndex}
        onPlayPause={() => (isPlaying ? pause() : resume())}
        onStop={stop}
        onRateChange={setRate}
        onOpenTranscript={handleOpenTranscriptFromPlayer}
        onNextInQueue={nextInQueue}
      />

      {/* Detail & Synchronized Transcript Modal */}
      <GuideDetailModal
        item={modalItem}
        currentTrackId={currentTrack?.id}
        isPlaying={isPlaying}
        activeSentenceIndex={activeSentenceIndex}
        onClose={() => setModalItem(null)}
        onPlayItem={toggleItem}
        onSelectFoodItem={(venue) => setModalItem(venue)}
      />
    </div>
  );
}
