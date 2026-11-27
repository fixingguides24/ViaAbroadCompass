import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Menu, Moon, Sun, X } from 'lucide-react';
import { DESTINATIONS, SectionTabId } from './data/destinations';
import { CountryNav } from './components/CountryNav';
import { BaselineChecklist } from './components/BaselineChecklist';
import { CountryDetailPanel } from './components/CountryDetailPanel';

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [selectedCountryId, setSelectedCountryId] = useState<string>(DESTINATIONS[0].id);
  const [activeTab, setActiveTab] = useState<SectionTabId>('all');
  const [isBaselineOpen, setIsBaselineOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('nsac-theme');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  const contentAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('nsac-theme', theme);
  }, [theme]);

  const selectedCountry =
    DESTINATIONS.find((c) => c.id === selectedCountryId) ?? DESTINATIONS[0];

  const handleSelectCountry = (id: string) => {
    setSelectedCountryId(id);

    if (contentAnchorRef.current) {
      const rect = contentAnchorRef.current.getBoundingClientRect();
      if (rect.top < 88) {
        const targetY = window.scrollY + rect.top - 96;
        window.scrollTo({
          top: Math.max(0, targetY),
          behavior: 'smooth',
        });
      }
    }
  };

  const scrollToElement = (elementId: string) => {
    window.setTimeout(() => {
      document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleQuickOverview = () => {
    setIsMobileMenuOpen(false);
    scrollToElement('overview');
  };

  const handleQuickBaseline = () => {
    setIsMobileMenuOpen(false);
    setIsBaselineOpen(true);
    scrollToElement('baseline-docs');
  };

  const handleQuickRequirements = () => {
    setIsMobileMenuOpen(false);
    setActiveTab('all');
    scrollToElement('selected-country-heading');
  };

  const handleQuickProcessFees = () => {
    setIsMobileMenuOpen(false);
    setActiveTab('5');
    scrollToElement('requirements-tabs');
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAF8F5] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col transition-colors duration-200"
    >
      {/* 3-Zone Top Bar */}
      <header className="bg-white dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-4 md:gap-8">
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
          >
            VIaAbroadCompass
          </a>

          {/* Desktop Quick Links */}
          <nav
            aria-label="Quick links"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569] dark:text-[#94A3B8]"
          >
            <button
              type="button"
              onClick={handleQuickOverview}
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={handleQuickBaseline}
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Baseline Docs
            </button>
            <button
              type="button"
              onClick={handleQuickRequirements}
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Requirements
            </button>
            <button
              type="button"
              onClick={handleQuickProcessFees}
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Process &amp; Fees
            </button>
          </nav>

          {/* Right Actions: Theme Toggle + Mobile Quick Navigation Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] hover:shadow-xs active:scale-[0.97] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden xs:inline sm:inline">Dark Mode</span>
                  <span className="sm:hidden">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span className="hidden xs:inline sm:inline">Light Mode</span>
                  <span className="sm:hidden">Light</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-quick-links"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-[#0F172A] dark:text-[#F8FAFC] transition-all duration-200 ease-out hover:border-[#2563EB] dark:hover:border-[#60A5FA] active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {isMobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Quick Links Drawer */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.nav
              id="mobile-quick-links"
              aria-label="Mobile quick links"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#FAF8F5] dark:bg-[#0F172A] px-4 py-3"
            >
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleQuickOverview}
                  className="flex items-center justify-center px-3 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] transition-all duration-150 active:scale-[0.98] hover:border-[#2563EB] dark:hover:border-[#60A5FA] cursor-pointer"
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={handleQuickBaseline}
                  className="flex items-center justify-center px-3 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] transition-all duration-150 active:scale-[0.98] hover:border-[#2563EB] dark:hover:border-[#60A5FA] cursor-pointer"
                >
                  Baseline Docs
                </button>
                <button
                  type="button"
                  onClick={handleQuickRequirements}
                  className="flex items-center justify-center px-3 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] transition-all duration-150 active:scale-[0.98] hover:border-[#2563EB] dark:hover:border-[#60A5FA] cursor-pointer"
                >
                  Requirements
                </button>
                <button
                  type="button"
                  onClick={handleQuickProcessFees}
                  className="flex items-center justify-center px-3 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] min-h-[44px] transition-all duration-150 active:scale-[0.98] hover:border-[#2563EB] dark:hover:border-[#60A5FA] cursor-pointer"
                >
                  Process &amp; Fees
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Editorial Hero Banner */}
      <section
        id="overview"
        className="bg-white dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors duration-200 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              <span className="font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                Nepal Outbound Academic Guide
              </span>
              <span aria-hidden="true">·</span>
              <span>Study Abroad Destinations</span>
              <span aria-hidden="true">·</span>
              <span>Alphabetical Order (A–Z)</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-[1.2]">
              VIaAbroadCompass
            </h1>
            <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#94A3B8] leading-[1.65] max-w-2xl">
              Explore complete, country-validated academic, financial, government-issued, and application requirements in strict alphabetical order (A–Z) for Nepali students planning to study abroad.
            </p>
          </div>

          {/* Editorial Study-Abroad Compass Motif */}
          <div className="hidden lg:flex items-center gap-4 px-5 py-4 rounded-xl bg-[#FAF8F5] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] shrink-0">
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] dark:bg-[#1E3A8A]/40 border border-[#DBEAFE] dark:border-[#1E40AF] flex items-center justify-center text-[#1D4ED8] dark:text-[#60A5FA]">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="text-xs space-y-0.5">
              <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {DESTINATIONS.length} Destinations · 5 Core Sections
              </div>
              <div className="text-[#475569] dark:text-[#94A3B8] font-mono tabular-nums">
                Alphabetical Guide (A–Z)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Choose Country From DropDown Bar */}
      <CountryNav
        destinations={DESTINATIONS}
        selectedId={selectedCountry.id}
        onSelect={handleSelectCountry}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {/* Collapsible Baseline Nepal Documents Card */}
        <BaselineChecklist
          isOpen={isBaselineOpen}
          onToggle={() => setIsBaselineOpen((prev) => !prev)}
        />

        {/* Country Detail Anchor & Panel */}
        <div ref={contentAnchorRef} className="scroll-mt-24">
          <CountryDetailPanel
            country={selectedCountry}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] mt-8 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>VIaAbroadCompass — Study Abroad Destinations Guide (A–Z)</span>
          <span>Verify final fee schedules and embassy notices prior to lodgement.</span>
        </div>
      </footer>
    </div>
  );
}
