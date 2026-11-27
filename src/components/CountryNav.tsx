import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Globe2 } from 'lucide-react';
import { CountryDestination } from '../data/destinations';

interface CountryNavProps {
  destinations: CountryDestination[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const CountryNav: React.FC<CountryNavProps> = ({
  destinations,
  selectedId,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const labelId = useId();
  const listboxId = useId();

  const selectedIndex = destinations.findIndex((d) => d.id === selectedId);
  const selectedCountry = destinations[selectedIndex] ?? destinations[0];

  useEffect(() => {
    setFocusedIndex(selectedIndex >= 0 ? selectedIndex : 0);
  }, [selectedIndex]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const target = optionRefs.current[focusedIndex];
      if (target) {
        target.focus({ preventScroll: true });
      }
    }
  }, [isOpen, focusedIndex]);

  const handleSelectOption = (id: string) => {
    onSelect(id);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handlePrevCountry = () => {
    const prevIdx = (selectedIndex - 1 + destinations.length) % destinations.length;
    onSelect(destinations[prevIdx].id);
  };

  const handleNextCountry = () => {
    const nextIdx = (selectedIndex + 1) % destinations.length;
    onSelect(destinations[nextIdx].id);
  };

  const handleOptionKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex((idx + 1) % destinations.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex((idx - 1 + destinations.length) % destinations.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setFocusedIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setFocusedIndex(destinations.length - 1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelectOption(destinations[idx].id);
    }
  };

  return (
    <nav
      aria-label="Choose Country From DropDown"
      className="sticky top-0 z-30 bg-[#FAF8F5]/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 md:py-3">
        <div
          ref={containerRef}
          className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-3"
        >
          {/* Mobile Label */}
          <div className="flex md:hidden items-center gap-1.5 text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] leading-none">
            <Globe2 className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
            <span>Choose Country From DropDown</span>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 flex-1 min-w-0">
            {/* Left: Desktop Label + Dropdown Trigger */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <label
                id={labelId}
                htmlFor={`${listboxId}-trigger`}
                className="hidden md:flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-[#94A3B8] whitespace-nowrap shrink-0"
              >
                <Globe2 className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>Choose Country From DropDown</span>
              </label>

              <div className="relative flex-1 max-w-xl min-w-0">
                <button
                  ref={triggerRef}
                  id={`${listboxId}-trigger`}
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isOpen}
                  aria-labelledby={`${labelId} ${listboxId}-trigger`}
                  onClick={() => setIsOpen((prev) => !prev)}
                  className={`group w-full flex items-center justify-between gap-2.5 px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl border text-left transition-all duration-200 ease-out min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] active:scale-[0.995] ${
                    isOpen
                      ? 'bg-white dark:bg-[#111827] border-[#2563EB] dark:border-[#60A5FA] shadow-md ring-2 ring-[#2563EB]/15 dark:ring-[#60A5FA]/20'
                      : 'bg-white dark:bg-[#111827] border-[#CBD5E1] dark:border-[#334155] hover:-translate-y-0.5 hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono tabular-nums text-xs font-semibold px-2 py-0.5 rounded-md bg-[#EFF6FF] dark:bg-[#1E3A8A]/50 text-[#1D4ED8] dark:text-[#93C5FD] border border-[#DBEAFE] dark:border-[#1E40AF] shrink-0 transition-colors duration-200 group-hover:bg-[#1D4ED8] group-hover:text-white dark:group-hover:bg-[#2563EB]">
                      {selectedCountry.index}
                    </span>
                    <div className="flex items-baseline gap-2 min-w-0">
                      <span className="text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate transition-colors duration-200 group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                        {selectedCountry.navName}
                      </span>
                      <span className="hidden sm:inline text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                        · {selectedCountry.visaPathway}
                      </span>
                    </div>
                  </div>

                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#475569] dark:text-[#94A3B8] shrink-0 transition-transform duration-200 ease-out group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] ${
                      isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-[#60A5FA]' : ''
                    }`}
                  />
                </button>

              {/* Animated Dropdown Listbox */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    role="listbox"
                    id={listboxId}
                    aria-label="Choose Country From DropDown"
                    className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#111827] border border-[#CBD5E1] dark:border-[#334155] rounded-xl shadow-xl overflow-hidden z-50"
                  >
                    <div className="px-3.5 py-2 border-b border-[#F1F5F9] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0F172A]/80 flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                        Choose Country From DropDown
                      </span>
                      <span className="font-mono tabular-nums">
                        A–Z · {destinations.length} Countries
                      </span>
                    </div>

                    <div className="max-h-[65vh] overflow-y-auto p-1.5 space-y-0.5">
                      {destinations.map((country, idx) => {
                        const isSelected = country.id === selectedId;
                        return (
                          <button
                            key={country.id}
                            ref={(el) => {
                              optionRefs.current[idx] = el;
                            }}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelectOption(country.id)}
                            onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                            className={`group/opt w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 ease-out min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] active:scale-[0.99] ${
                              isSelected
                                ? 'bg-[#EFF6FF] dark:bg-[#1E3A8A]/40 text-[#1D4ED8] dark:text-[#93C5FD]'
                                : 'text-[#0F172A] dark:text-[#E2E8F0] hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B] hover:translate-x-1'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`font-mono tabular-nums text-xs font-semibold px-2 py-0.5 rounded shrink-0 transition-colors duration-150 ${
                                  isSelected
                                    ? 'bg-[#1D4ED8] text-white dark:bg-[#2563EB]'
                                    : 'bg-[#F1F5F9] dark:bg-[#1E293B] text-[#64748B] dark:text-[#94A3B8] group-hover/opt:bg-[#DBEAFE] dark:group-hover/opt:bg-[#1E3A8A] group-hover/opt:text-[#1D4ED8] dark:group-hover/opt:text-[#93C5FD]'
                                }`}
                              >
                                {country.index}
                              </span>
                              <div className="min-w-0">
                                <div className="text-sm font-semibold truncate transition-colors duration-150 group-hover/opt:text-[#1D4ED8] dark:group-hover/opt:text-[#60A5FA]">
                                  {country.navName}
                                </div>
                                <div className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                                  {country.regionLabel} · {country.visaPathway}
                                </div>
                              </div>
                            </div>

                            {isSelected && (
                              <Check
                                aria-hidden="true"
                                className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Quick Prev / Next Country Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrevCountry}
              aria-label="Previous country"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-medium text-[#475569] dark:text-[#CBD5E1] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#93C5FD] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] hover:shadow-xs active:scale-[0.96] min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={handleNextCountry}
              aria-label="Next country"
              className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-medium text-[#475569] dark:text-[#CBD5E1] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#93C5FD] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] hover:shadow-xs active:scale-[0.96] min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
