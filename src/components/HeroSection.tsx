import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Compass, Sparkles, Film, Image as ImageIcon, Flame } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface HeroSectionProps {
  onExploreClick: () => void;
  onPlanVisitClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onPlanVisitClick,
}) => {
  const { t, isHindi } = useLanguage();
  const [isVideoMode, setIsVideoMode] = useState<boolean>(false);

  const handleExplore = () => {
    playTempleChime();
    onExploreClick();
  };

  const handlePlan = () => {
    playTempleChime();
    onPlanVisitClick();
  };

  return (
    <section id="hero-section" className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-between overflow-hidden bg-stone-950 text-white">
      
      {/* Background Media: Photo or Simulated Cinematic Aerial Drone View */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_braj_vrindavan_1793632395172.jpg"
          alt="Sacred Vrindavan and Yamuna River at twilight illuminated with floating lamps"
          className={`h-full w-full object-cover object-center transition-all duration-1000 ${
            isVideoMode ? 'scale-105 filter brightness-110' : 'scale-100'
          }`}
          referrerPolicy="no-referrer"
        />

        {/* Cinematic Simulated River Glow Animation when in video mode */}
        {isVideoMode && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#651C32]/40 via-transparent to-amber-950/20 mix-blend-overlay animate-pulse" />
        )}

        {/* Subtle dark vignette overlay for optimum typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/35" />
      </div>

      {/* Mode Switcher pill top right */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 flex justify-end">
        <div className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 p-1 text-[11px] font-semibold backdrop-blur-md">
          <button
            onClick={() => setIsVideoMode(false)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
              !isVideoMode ? 'bg-[#651C32] text-amber-200' : 'text-stone-300 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3 w-3" />
            <span>{t('hero.photoMode')}</span>
          </button>
          <button
            onClick={() => {
              playTempleChime();
              setIsVideoMode(true);
            }}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
              isVideoMode ? 'bg-[#651C32] text-amber-200' : 'text-stone-300 hover:text-white'
            }`}
          >
            <Film className="h-3 w-3" />
            <span>{t('hero.videoMode')}</span>
          </button>
        </div>
      </div>

      {/* Central Hero Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          
          {/* Sacred Kicker (Zero-Pill discipline) */}
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-400">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>{t('hero.badge')}</span>
            <span aria-hidden="true">·</span>
            <span className="text-stone-300 normal-case font-medium">
              {isHindi ? '५,००० वर्ष प्राचीन सजीव तीर्थ' : '5,000 Years Living Devotion'}
            </span>
          </div>

          {/* Master Headline: Experience the Divine. Discover the Heritage. */}
          <h1 className="mt-4 font-serif text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight [text-wrap:balance]">
            <span>{t('hero.headline')}</span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-stone-200">
            {t('hero.description')}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              onClick={handleExplore}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:from-[#B45309] hover:to-[#92400E] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <span>{t('hero.ctaExplore')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={handlePlan}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Compass className="h-4 w-4 text-amber-300" />
              <span>{t('hero.ctaPlan')}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Proof & Scale Strip (Adjacency principle) */}
      <div className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 text-xs">
            
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300 shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-sm font-bold text-white">
                  {t('hero.statsTemples')}
                </p>
                <p className="text-stone-400 text-[11px]">
                  {isHindi ? 'वृंदावन, मथुरा व गोवर्धन' : 'Across 84-Kos Braj Mandala'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#651C32]/40 text-amber-300 shrink-0">
                <Flame className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-sm font-bold text-white">
                  {t('hero.statsAntiquity')}
                </p>
                <p className="text-stone-400 text-[11px]">
                  {isHindi ? 'वैदिक काल से अनवरत पूजन' : 'Unbroken Vedic Lineage'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 shrink-0">
                <Compass className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-sm font-bold text-white">
                  {t('hero.statsPilgrims')}
                </p>
                <p className="text-stone-400 text-[11px]">
                  {isHindi ? 'विश्वभर से श्रद्धालु एवं साधक' : 'Pilgrims from over 100 nations'}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};
