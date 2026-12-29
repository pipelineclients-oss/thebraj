import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { TemplesHomeView } from './components/TemplesHomeView';
import { AllServicesView } from './components/AllServicesView';
import { DarshanTimingsView } from './components/DarshanTimingsView';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { AdminDashboard } from './components/AdminDashboard';
import { TicketDocumentSheet, type TicketData } from './components/PrintableTicket';
import { playTempleChime } from './utils/templeAmbiance';
import { buildSafeWhatsAppUrl } from './utils/templates';

function TheBrajMainApp() {
  const { isHindi } = useLanguage();
  const { siteSettings } = useCatalog();

  const [activePage, setActivePage] = useState<1 | 2 | 3>(1);
  const [selectedTempleId, setSelectedTempleId] = useState<string>('bankebihari');
  const [adminOpen, setAdminOpen] = useState(false);
  const [printTicket, setPrintTicket] = useState<TicketData | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const maybeChime = () => {
    if (soundEnabled) {
      playTempleChime();
    }
  };

  const handleNavigatePage = (page: 1 | 2 | 3, templeId?: string) => {
    maybeChime();
    if (templeId) setSelectedTempleId(templeId);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrintTicket = (ticket: TicketData) => {
    setPrintTicket(ticket);
    setTimeout(() => {
      window.print();
    }, 120);
  };

  const floatingWaUrl = buildSafeWhatsAppUrl(
    siteSettings.helplineRaw,
    isHindi
      ? 'राधे राधे! मुझे द ब्रज (The Braj) के ५ प्रमुख धामों की दर्शन व सेवा जानकारी चाहिए।'
      : 'Namaste The Braj! I would like details on temple darshan and seva facilitation.'
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 transition-colors dark:bg-[#120D10] dark:text-stone-100">
      <div className="flex min-h-screen flex-col no-print">
        <Navbar
          activePage={activePage}
          onChangePage={(p) => handleNavigatePage(p)}
          onOpenQuickBooking={() => handleNavigatePage(2)}
        />

        <main className="flex-1 pb-16 lg:pb-0">
          {activePage === 1 && (
            <TemplesHomeView
              onGoToServices={(tId) => handleNavigatePage(2, tId)}
              onGoToTimings={(tId) => handleNavigatePage(3, tId)}
              onOpenQuickBooking={(tId) => handleNavigatePage(2, tId)}
            />
          )}

          {activePage === 2 && (
            <AllServicesView
              initialTempleId={selectedTempleId}
              onBookServiceClick={(tId) => setSelectedTempleId(tId)}
              onPrintTicket={handlePrintTicket}
            />
          )}

          {activePage === 3 && (
            <DarshanTimingsView
              onGoToBooking={(tId) => handleNavigatePage(2, tId)}
              onPrintTicket={handlePrintTicket}
            />
          )}
        </main>

        <Footer
          onSelectTemple={(tId) => handleNavigatePage(2, tId)}
          onChangePage={(p) => handleNavigatePage(p)}
          onOpenAdmin={() => setAdminOpen(true)}
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
        />

        <MobileStickyBar
          onOpenBooking={() => handleNavigatePage(2)}
          onActionSound={maybeChime}
        />

        <aside aria-label="Quick WhatsApp Contact" className="fixed bottom-16 right-4 z-30 lg:bottom-6 lg:right-6">
          <a
            href={floatingWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Direct WhatsApp Contact"
            title={`WhatsApp: ${siteSettings.helplineDisplay}`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-800"
          >
            <MessageCircle className="h-6 w-6" />
          </a>
        </aside>
      </div>

      {adminOpen && (
        <AdminDashboard
          onClose={() => setAdminOpen(false)}
          onPrintTicket={handlePrintTicket}
        />
      )}

      {/* Dedicated single-page print sheet */}
      <div className="print-only-sheet">
        {printTicket && (
          <TicketDocumentSheet
            booking={printTicket}
            helplineDisplay={siteSettings.helplineDisplay}
          />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <CatalogProvider>
            <TheBrajMainApp />
          </CatalogProvider>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
