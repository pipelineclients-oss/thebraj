import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/brajData';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

type GalleryFilter = 'all' | 'temple' | 'architecture' | 'festival' | 'ghat' | 'ritual';

export const PhotoGallery: React.FC = () => {
  const { t, isHindi, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('all');
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const filteredPhotos = GALLERY_PHOTOS.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  const handleOpenLightbox = (index: number) => {
    playTempleChime();
    setActivePhotoIdx(index);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx !== null) {
      setActivePhotoIdx(activePhotoIdx === 0 ? filteredPhotos.length - 1 : activePhotoIdx - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx !== null) {
      setActivePhotoIdx(activePhotoIdx === filteredPhotos.length - 1 ? 0 : activePhotoIdx + 1);
    }
  };

  return (
    <section id="gallery-section" className="bg-[#FAF8F5] py-16 transition-colors dark:bg-[#120D10] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Filters */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
              <Sparkles className="h-4 w-4 text-[#D97706]" />
              <span>{t('gallery.badge')}</span>
            </div>

            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl lg:text-4xl dark:text-stone-100">
              {t('gallery.title')}
            </h2>

            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-stone-600 dark:text-stone-400">
              {t('gallery.subtitle')}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-amber-900/15 bg-white p-1 shadow-xs dark:border-stone-800 dark:bg-stone-900">
            <button
              onClick={() => setActiveCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('gallery.filterAll')}
            </button>
            <button
              onClick={() => setActiveCategory('temple')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'temple'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('gallery.filterTemples')}
            </button>
            <button
              onClick={() => setActiveCategory('architecture')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'architecture'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('gallery.filterArchitecture')}
            </button>
            <button
              onClick={() => setActiveCategory('festival')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'festival'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('gallery.filterFestivals')}
            </button>
            <button
              onClick={() => setActiveCategory('ghat')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'ghat'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('gallery.filterGhats')}
            </button>
            <button
              onClick={() => setActiveCategory('ritual')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                activeCategory === 'ritual'
                  ? 'bg-[#651C32] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
              }`}
            >
              {t('gallery.filterRituals')}
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => handleOpenLightbox(idx)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-amber-900/10 bg-stone-900 shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title[language]}
                className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-xs opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </div>

              {/* Photo Information */}
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-amber-300">
                  <MapPin className="h-3 w-3" />
                  <span>{photo.location[language]}</span>
                </div>
                <h4 className="mt-1 font-serif text-base font-bold text-white">
                  {photo.title[language]}
                </h4>
                <p className="mt-1 text-xs text-stone-300 line-clamp-2">
                  {photo.caption[language]}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhotoIdx !== null && (
        <div
          onClick={() => setActivePhotoIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          {/* Close */}
          <button
            onClick={() => setActivePhotoIdx(null)}
            className="absolute right-5 top-5 z-50 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
            aria-label="Close Lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Previous */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Previous Photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Next */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Next Photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Active Image Box */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
          >
            <img
              src={filteredPhotos[activePhotoIdx].imageUrl}
              alt={filteredPhotos[activePhotoIdx].title[language]}
              className="max-h-[70vh] w-full object-contain mx-auto"
              referrerPolicy="no-referrer"
            />
            <div className="bg-stone-900 p-4 text-white">
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span>{filteredPhotos[activePhotoIdx].location[language]}</span>
                <span>{activePhotoIdx + 1} / {filteredPhotos.length}</span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-bold text-white">
                {filteredPhotos[activePhotoIdx].title[language]}
              </h3>
              <p className="mt-1 text-xs text-stone-300">
                {filteredPhotos[activePhotoIdx].caption[language]}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
