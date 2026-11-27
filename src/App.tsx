import { useEffect, useRef, useState } from 'react';
import { Compass, Moon, Sun } from 'lucide-react';
import { DESTINATIONS, SectionTabId } from './data/destinations';
import { CountryNav } from './components/CountryNav';
import { BaselineChecklist } from './components/BaselineChecklist';
import { CountryDetailPanel } from './components/CountryDetailPanel';

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [selectedCountryId, setSelectedCountryId] = useState<string>(DESTINATIONS[0].id);
  const [activeTab, setActiveTab] = useState<SectionTabId>('all');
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

  const handleJumpToSection = (tab: SectionTabId, anchorId?: string) => {
    setActiveTab(tab);
    if (anchorId) {
      window.setTimeout(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F5] dark:bg-[#0B1120] text-[#0F172A] dark:text-[#F8FAFC] flex flex-col transition-colors duration-200">
      {/* 3-Zone Top Bar */}
      <header className="bg-white dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
          >
            Nepal Study Abroad Compass
          </a>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
            <a
              href="#overview"
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
            >
              Overview
            </a>
            <a
              href="#baseline-docs"
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
            >
              Baseline Docs
            </a>
            <button
              type="button"
              onClick={() => handleJumpToSection('all', 'requirements-tabs')}
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Requirements
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('5', 'requirements-tabs')}
              className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4 cursor-pointer"
            >
              Process & Fees
            </button>
          </div>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] hover:shadow-xs active:scale-[0.97] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero Banner */}
      <section
        id="overview"
        className="bg-white dark:bg-[#111827] border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors duration-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              <span className="font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                Nepal Outbound Academic Guide
              </span>
              <span aria-hidden="true">·</span>
              <span>Top 10 Destinations</span>
              <span aria-hidden="true">·</span>
              <span>Alphabetical Order (A–Z)</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-[1.2]">
              Nepal Study Abroad Compass — Top 10 Destinations
            </h1>
            <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#94A3B8] leading-[1.65] max-w-2xl">
              Explore complete, country-validated academic, financial, government-issued, and application requirements in strict alphabetical order (A–Z) for the 10 most applied study-abroad destinations from Nepal.
            </p>
          </div>

          {/* Editorial Study-Abroad Compass Motif */}
          <div className="hidden lg:flex items-center gap-4 px-5 py-4 rounded-xl bg-[#FAF8F5] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-[#1E293B] shrink-0">
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] dark:bg-[#1E3A8A]/40 border border-[#DBEAFE] dark:border-[#1E40AF] flex items-center justify-center text-[#1D4ED8] dark:text-[#60A5FA]">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="text-xs space-y-0.5">
              <div className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                10 Destinations · 5 Core Sections
              </div>
              <div className="text-[#475569] dark:text-[#94A3B8] font-mono tabular-nums">
                01 Australia → 10 USA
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
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Collapsible Baseline Nepal Documents Card */}
        <BaselineChecklist />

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
          <span>Nepal Study Abroad Compass — Top 10 Destinations (A–Z)</span>
          <span>Verify final fee schedules and embassy notices prior to lodgement.</span>
        </div>
      </footer>
    </div>
  );
}
