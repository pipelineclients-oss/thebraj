import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BRAJ_DESTINATIONS, FESTIVALS_CALENDAR, BRAJ_HISTORY_TIMELINE } from '../data/brajData';
import { Search, X, MapPin, Calendar, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { playTempleChime } from '../utils/templeAmbiance';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemple: (templeId: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectTemple,
  onNavigateSection,
}) => {
  const { t, isHindi, language } = useLanguage();
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results: Array<{
      id: string;
      title: string;
      subtitle: string;
      category: 'temple' | 'festival' | 'history' | 'darshan';
      action: () => void;
    }> = [];

    // 1. Search Temples & Destinations
    BRAJ_DESTINATIONS.forEach((d) => {
      const matchName = d.name.en.toLowerCase().includes(q) || d.name.hi.includes(q);
      const matchDeity = d.deity.en.toLowerCase().includes(q) || d.deity.hi.includes(q);
      const matchLoc = d.location.en.toLowerCase().includes(q) || d.location.hi.includes(q);
      const matchDesc = d.shortDesc.en.toLowerCase().includes(q) || d.shortDesc.hi.includes(q);

      if (matchName || matchDeity || matchLoc || matchDesc) {
        results.push({
          id: d.id,
          title: d.name[language],
          subtitle: `${d.location[language]} · ${d.deity[language]}`,
          category: 'temple',
          action: () => {
            onSelectTemple(d.id);
            onClose();
          }
        });
      }

      // Check aartis
      d.aartiTimings.forEach((a) => {
        if (a.name.en.toLowerCase().includes(q) || a.name.hi.includes(q)) {
          results.push({
            id: `${d.id}-${a.name.en}`,
            title: `${d.name[language]} — ${a.name[language]}`,
            subtitle: `${isHindi ? 'आरती समय:' : 'Aarti Time:'} ${a.summerTime} / ${a.winterTime}`,
            category: 'darshan',
            action: () => {
              onNavigateSection('darshan-section');
              onClose();
            }
          });
        }
      });
    });

    // 2. Search Festivals
    FESTIVALS_CALENDAR.forEach((f) => {
      if (
        f.name.en.toLowerCase().includes(q) ||
        f.name.hi.includes(q) ||
        f.description.en.toLowerCase().includes(q) ||
        f.description.hi.includes(q)
      ) {
        results.push({
          id: f.id,
          title: f.name[language],
          subtitle: `${f.date2026} · ${f.typicalSeason[language]}`,
          category: 'festival',
          action: () => {
            onNavigateSection('festivals-section');
            onClose();
          }
        });
      }
    });

    // 3. Search History
    BRAJ_HISTORY_TIMELINE.forEach((h, idx) => {
      if (
        h.title.en.toLowerCase().includes(q) ||
        h.title.hi.includes(q) ||
        h.description.en.toLowerCase().includes(q) ||
        h.description.hi.includes(q)
      ) {
        results.push({
          id: `hist-${idx}`,
          title: h.title[language],
          subtitle: `${h.yearDisplay[language]} · ${h.badge[language]}`,
          category: 'history',
          action: () => {
            onNavigateSection('history-section');
            onClose();
          }
        });
      }
    });

    return results;
  }, [query, language, isHindi, onSelectTemple, onNavigateSection, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-amber-900/20 bg-[#FAF8F5] shadow-2xl transition-colors dark:border-stone-800 dark:bg-stone-900"
        role="dialog"
        aria-modal="true"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-stone-200 px-4 py-3.5 dark:border-stone-800">
          <Search className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="flex-1 bg-transparent text-sm font-medium text-stone-900 placeholder:text-stone-400 focus:outline-none dark:text-stone-100"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="rounded-lg p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-semibold text-stone-500 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-400 dark:hover:bg-stone-800"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4">
          {query.trim() === '' ? (
            <div>
              <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                {t('search.popular')}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['Banke Bihari', 'Radha Raman', 'Prem Mandir', 'Govardhan Parikrama', 'Lathmar Holi', 'Aarti Timings', 'Yamuna Ghats'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-700 hover:border-amber-900/30 hover:bg-amber-50 dark:border-stone-800 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="space-y-2">
              {searchResults.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    playTempleChime();
                    item.action();
                  }}
                  className="group flex w-full items-center justify-between rounded-xl border border-stone-200/80 bg-white p-3 text-left transition-colors hover:border-amber-900/30 hover:bg-amber-50/50 dark:border-stone-800 dark:bg-stone-800/80 dark:hover:bg-stone-800"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 shrink-0">
                      {item.category === 'temple' && <MapPin className="h-4 w-4" />}
                      {item.category === 'darshan' && <Clock className="h-4 w-4" />}
                      {item.category === 'festival' && <Calendar className="h-4 w-4" />}
                      {item.category === 'history' && <BookOpen className="h-4 w-4" />}
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-stone-900 group-hover:text-[#651C32] dark:text-stone-100 dark:group-hover:text-amber-300">
                        {item.title}
                      </h4>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 text-stone-400 transition-transform group-hover:translate-x-1 group-hover:text-[#651C32] dark:group-hover:text-amber-400" />
                </button>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-stone-500 dark:text-stone-400">
              <p>{t('search.noResults')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
