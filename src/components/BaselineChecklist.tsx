import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, FileCheck2 } from 'lucide-react';
import { BASELINE_NEPAL_DATA } from '../data/destinations';
import { RichText } from './RichText';

interface BaselineChecklistProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const BaselineChecklist: React.FC<BaselineChecklistProps> = ({
  isOpen,
  onToggle,
}) => {
  return (
    <section
      id="baseline-docs"
      aria-labelledby="baseline-nepal-heading"
      className="group bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl overflow-hidden transition-all duration-200 ease-out hover:border-[#CBD5E1] dark:hover:border-[#334155] hover:shadow-sm scroll-mt-24"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="baseline-nepal-panel"
        className="w-full flex items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-6 sm:py-4 text-left transition-all duration-200 ease-out hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset active:scale-[0.998] cursor-pointer min-h-[48px]"
      >
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <span
            aria-hidden="true"
            className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#FFFBEB] dark:bg-[#78350F]/40 text-[#D97706] dark:text-[#FBBF24] border border-[#FDE68A] dark:border-[#92400E] shrink-0 transition-transform duration-200 ease-out group-hover:scale-105"
          >
            <FileCheck2 className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2
                id="baseline-nepal-heading"
                className="font-serif text-base sm:text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight transition-colors duration-200 group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]"
              >
                Baseline Nepal Documents
              </h2>
              <span className="text-xs sm:text-sm text-[#475569] dark:text-[#94A3B8] font-normal">
                Common to almost all destinations · Except India
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] whitespace-nowrap shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          <span className="hidden xs:inline sm:inline">
            {isOpen ? 'Hide checklist' : 'View checklist'}
          </span>
          <span className="sm:hidden">{isOpen ? 'Hide' : 'View'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ease-out ${
              isOpen ? 'rotate-180' : 'rotate-0'
            }`}
            aria-hidden="true"
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="baseline-nepal-panel"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="px-4 pb-5 pt-4 sm:px-6 sm:pb-6 border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#FAF8F5]/70 dark:bg-[#0B1120]/50"
          >
            <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1">
              {BASELINE_NEPAL_DATA.title}
            </p>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8] mb-4 max-w-3xl">
              {BASELINE_NEPAL_DATA.intro}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BASELINE_NEPAL_DATA.items.map((item) => (
                <div
                  key={item.id}
                  className="group/card bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-lg p-4 sm:p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#93C5FD] dark:hover:border-[#3B82F6]/60 hover:shadow-md"
                >
                  <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2 transition-colors duration-200 group-hover/card:text-[#1D4ED8] dark:group-hover/card:text-[#60A5FA]">
                    {item.label}
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-[1.65]">
                    <RichText text={item.content} />
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
