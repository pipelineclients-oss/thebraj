import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CINEMATIC_VIDEOS } from '../data/brajData';
import { Play, Pause, Film, Volume2, Sparkles, Clock, Compass } from 'lucide-react';
import { playTempleChime, toggleAmbiance } from '../utils/templeAmbiance';

export const CinematicVideoSection: React.FC = () => {
  const { t, language, isHindi } = useLanguage();
  const [activeVideoId, setActiveVideoId] = useState<string>('v1');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(35);

  const currentVideo = CINEMATIC_VIDEOS.find((v) => v.id === activeVideoId) || CINEMATIC_VIDEOS[0];

  const handlePlayToggle = () => {
    playTempleChime();
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      toggleAmbiance(true);
    }
  };

  const handleSelectVideo = (id: string) => {
    playTempleChime();
    setActiveVideoId(id);
    setIsPlaying(true);
    setProgress(0);
  };

  return (
    <section id="video-section" className="border-t border-amber-900/10 bg-stone-950 py-16 text-white transition-colors sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <Film className="h-4 w-4 text-amber-300" />
            <span>{t('videos.badge')}</span>
          </div>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {t('videos.title')}
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-300">
            {t('videos.subtitle')}
          </p>
        </div>

        {/* Video Player Display Container */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl">
          <div className="relative aspect-video w-full max-h-[550px] overflow-hidden">
            <img
              src={currentVideo.thumbnailUrl}
              alt={currentVideo.title[language]}
              className={`h-full w-full object-cover transition-transform duration-1000 ${
                isPlaying ? 'scale-105' : 'scale-100'
              }`}
              referrerPolicy="no-referrer"
            />
            
            {/* Scrim Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30" />

            {/* Simulated Animated Pulse when playing */}
            {isPlaying && (
              <div className="absolute inset-0 bg-amber-500/10 mix-blend-screen animate-pulse pointer-events-none" />
            )}

            {/* Big Play Button in Center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={handlePlayToggle}
                className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#651C32]/90 text-amber-200 shadow-2xl backdrop-blur-md transition-all hover:scale-110 hover:bg-[#851E3C] focus:outline-none focus:ring-4 focus:ring-amber-400/50"
                aria-label={isPlaying ? t('videos.pause') : t('videos.play')}
              >
                {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="ml-1 h-8 w-8 fill-amber-300" />}
              </button>
            </div>

            {/* Video Meta Overlay at Top */}
            <div className="absolute left-6 top-6 flex items-center gap-2">
              <span className="rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                {currentVideo.category[language]}
              </span>
              <span className="rounded-md bg-black/60 px-2.5 py-1 font-mono text-[11px] text-stone-300 backdrop-blur-md">
                {currentVideo.duration}
              </span>
            </div>

            {/* Interactive Player Controls Bar at Bottom */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 text-white">
              
              {/* Progress Slider */}
              <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden cursor-pointer mb-3">
                <div
                  className="bg-amber-400 h-full transition-all duration-300 rounded-full"
                  style={{ width: isPlaying ? '72%' : `${progress}%` }}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                    {currentVideo.title[language]}
                  </h3>
                  <p className="text-xs text-stone-300 mt-0.5">
                    {currentVideo.directorNote[language]}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-xs text-amber-300 font-medium">
                    <Volume2 className="h-4 w-4" />
                    <span>{isHindi ? 'भक्ति नाद सक्रिय' : 'Sacred Audio Active'}</span>
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Video Selection Playlist */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {CINEMATIC_VIDEOS.map((video) => (
            <div
              key={video.id}
              onClick={() => handleSelectVideo(video.id)}
              className={`group flex cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 transition-all ${
                activeVideoId === video.id
                  ? 'border-amber-400 bg-white/10 shadow-lg'
                  : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              <div className="relative h-16 w-24 overflow-hidden rounded-xl bg-stone-900 shrink-0">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title[language]}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <Play className="h-4 w-4 fill-white text-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase font-semibold text-amber-400">
                  {video.category[language]}
                </span>
                <h4 className="font-serif text-xs font-bold text-white truncate group-hover:text-amber-200">
                  {video.title[language]}
                </h4>
                <span className="text-[11px] font-mono text-stone-400">
                  {video.duration}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
