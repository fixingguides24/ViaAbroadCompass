import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import {
  CountryDestination,
  SECTION_TABS,
  SectionTabId,
  StandardSection,
} from '../data/destinations';
import { RichText } from './RichText';

interface CountryDetailPanelProps {
  country: CountryDestination;
  activeTab: SectionTabId;
  onSelectTab: (tab: SectionTabId) => void;
}

const StandardSectionCard: React.FC<{
  countryId: string;
  sectionNumber: string;
  section: StandardSection;
  accentTone?: 'indigo' | 'teal' | 'amber' | 'slate';
  checkedItems: Record<string, boolean>;
  onToggleItem: (key: string) => void;
}> = ({
  countryId,
  sectionNumber,
  section,
  accentTone = 'indigo',
  checkedItems,
  onToggleItem,
}) => {
  const numberStyles: Record<string, string> = {
    indigo:
      'text-[#1D4ED8] dark:text-[#93C5FD] bg-[#EFF6FF] dark:bg-[#1E3A8A]/45 border-[#DBEAFE] dark:border-[#1E40AF]',
    teal: 'text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#134E4A]/45 border-[#CCFBF1] dark:border-[#115E59]',
    amber:
      'text-[#B45309] dark:text-[#FBBF24] bg-[#FFFBEB] dark:bg-[#78350F]/40 border-[#FDE68A] dark:border-[#92400E]',
    slate:
      'text-[#334155] dark:text-[#CBD5E1] bg-[#F8FAFC] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-[#334155]',
  };

  return (
    <article className="group bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 sm:p-7 flex flex-col transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#93C5FD] dark:hover:border-[#3B82F6]/60 hover:shadow-md">
      <div className="flex items-start gap-3 pb-4 mb-4 border-b border-[#F1F5F9] dark:border-[#1E293B]">
        <span
          className={`font-mono tabular-nums text-xs font-semibold px-2 py-1 rounded border shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${numberStyles[accentTone]}`}
        >
          0{sectionNumber}
        </span>
        <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] leading-snug transition-colors duration-200 group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
          {section.title}
        </h3>
      </div>

      <ul className="space-y-2 text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-[1.65]">
        {section.items.map((item, idx) => {
          const itemKey = `${countryId}-s${sectionNumber}-i${idx}`;
          const isChecked = !!checkedItems[itemKey];
          return (
            <li key={idx}>
              <button
                type="button"
                onClick={() => onToggleItem(itemKey)}
                aria-pressed={isChecked}
                className={`group/item w-full flex items-start gap-3 text-left px-2.5 py-2 -mx-2.5 rounded-lg transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] active:scale-[0.995] ${
                  isChecked
                    ? 'bg-[#EFF6FF]/80 dark:bg-[#1E3A8A]/25 text-[#0F172A] dark:text-[#F8FAFC]'
                    : 'hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/60 hover:translate-x-0.5'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-[7px] w-4 h-4 rounded flex items-center justify-center shrink-0 transition-all duration-200 ${
                    isChecked
                      ? 'bg-[#1D4ED8] dark:bg-[#2563EB] text-white scale-105'
                      : 'border border-[#CBD5E1] dark:border-[#475569] bg-white dark:bg-[#0F172A] group-hover/item:border-[#2563EB] dark:group-hover/item:border-[#60A5FA] group-hover/item:scale-110'
                  }`}
                >
                  {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </span>
                <span className="min-w-0 transition-colors duration-200 group-hover/item:text-[#0F172A] dark:group-hover/item:text-[#F8FAFC]">
                  <RichText text={item} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </article>
  );
};

export const CountryDetailPanel: React.FC<CountryDetailPanelProps> = ({
  country,
  activeTab,
  onSelectTab,
}) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const showAll = activeTab === 'all';

  const handleToggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id={`country-panel-${country.id}`}
      aria-labelledby="selected-country-heading"
      className="space-y-6"
    >
      {/* Country Header, Validated Snapshot & Section Navigation */}
      <div className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 sm:p-7 transition-colors duration-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B] dark:text-[#94A3B8] font-medium">
              <span className="font-mono tabular-nums text-[#1D4ED8] dark:text-[#60A5FA] font-semibold">
                Destination {country.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{country.regionLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#0F766E] dark:text-[#2DD4BF]">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Country-Validated Guide</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="selected-country-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-tight"
              >
                {country.title}
              </h2>
              <span className="inline-flex items-center font-mono text-xs font-medium text-[#1E3A8A] dark:text-[#93C5FD] bg-[#EFF6FF] dark:bg-[#1E3A8A]/40 border border-[#BFDBFE] dark:border-[#1E40AF] rounded-md px-2.5 py-1 whitespace-nowrap shrink-0">
                {country.visaPathway}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#64748B] dark:text-[#94A3B8] shrink-0">
            Click any requirement line to mark reviewed
          </p>
        </div>

        {/* 4-Column Validated Key Facts Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 pt-4 pb-4 sm:pt-5 sm:pb-5 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          {country.snapshot.map((metric) => (
            <button
              key={metric.label}
              type="button"
              onClick={() => onSelectTab(metric.targetTab)}
              className="group/kpi text-left bg-[#F8FAFC] dark:bg-[#0F172A]/80 border border-[#E2E8F0] dark:border-[#1E293B] rounded-lg p-3.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-white dark:hover:bg-[#1E293B] hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:shadow-sm active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                <span className="truncate">{metric.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 opacity-60 transition-transform duration-200 group-hover/kpi:translate-x-0.5 group-hover/kpi:-translate-y-0.5 group-hover/kpi:text-[#1D4ED8] dark:group-hover/kpi:text-[#60A5FA] group-hover/kpi:opacity-100 shrink-0"
                />
              </div>
              <div className="mt-1 font-mono tabular-nums text-sm sm:text-[15px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-200 group-hover/kpi:text-[#1D4ED8] dark:group-hover/kpi:text-[#60A5FA] truncate">
                {metric.value}
              </div>
              <div className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8] truncate">
                {metric.note}
              </div>
            </button>
          ))}
        </div>

        {/* Section Tabs + All 5 Sections Toggle */}
        <div id="requirements-tabs" className="pt-4 scroll-mt-24">
          <div
            role="tablist"
            aria-label={`Requirement sections for ${country.title}`}
            className="flex items-center gap-2 overflow-x-auto md:flex-wrap no-scrollbar py-0.5"
          >
            {SECTION_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-3.5 py-2 rounded-lg border text-xs sm:text-[13px] font-medium transition-all duration-200 ease-out whitespace-nowrap shrink-0 min-h-[44px] sm:min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 active:scale-[0.97] ${
                    isActive
                      ? 'bg-[#1D4ED8] dark:bg-[#2563EB] border-[#1D4ED8] dark:border-[#2563EB] text-white shadow-sm font-semibold'
                      : 'bg-[#F8FAFC] dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#334155] text-[#475569] dark:text-[#CBD5E1] hover:-translate-y-0.5 hover:bg-white dark:hover:bg-[#1E293B] hover:border-[#93C5FD] dark:hover:border-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Content Body */}
      <motion.div
        key={`${country.id}-${activeTab}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className={
            showAll
              ? 'grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch'
              : 'max-w-4xl'
          }
        >
          {(showAll || activeTab === '1') && (
            <StandardSectionCard
              countryId={country.id}
              sectionNumber="1"
              section={country.section1}
              accentTone="indigo"
              checkedItems={checkedItems}
              onToggleItem={handleToggleItem}
            />
          )}

          {(showAll || activeTab === '2') && (
            <StandardSectionCard
              countryId={country.id}
              sectionNumber="2"
              section={country.section2}
              accentTone="teal"
              checkedItems={checkedItems}
              onToggleItem={handleToggleItem}
            />
          )}

          {(showAll || activeTab === '3') && (
            <StandardSectionCard
              countryId={country.id}
              sectionNumber="3"
              section={country.section3}
              accentTone="slate"
              checkedItems={checkedItems}
              onToggleItem={handleToggleItem}
            />
          )}

          {(showAll || activeTab === '4') && (
            <StandardSectionCard
              countryId={country.id}
              sectionNumber="4"
              section={country.section4}
              accentTone="amber"
              checkedItems={checkedItems}
              onToggleItem={handleToggleItem}
            />
          )}

          {(showAll || activeTab === '5') && (
            <article
              id="section-process-cost"
              className={`group bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B] rounded-xl p-5 sm:p-7 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#93C5FD] dark:hover:border-[#3B82F6]/60 hover:shadow-md scroll-mt-24 ${
                showAll ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-start gap-3 pb-4 mb-6 border-b border-[#F1F5F9] dark:border-[#1E293B]">
                <span className="font-mono tabular-nums text-xs font-semibold px-2 py-1 rounded border text-[#1D4ED8] dark:text-[#93C5FD] bg-[#EFF6FF] dark:bg-[#1E3A8A]/45 border-[#DBEAFE] dark:border-[#1E40AF] shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105">
                  05
                </span>
                <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#0F172A] dark:text-[#F8FAFC] leading-snug transition-colors duration-200 group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                  {country.section5.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8">
                {/* Step-by-step flow */}
                <div className="lg:col-span-7">
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-3.5">
                    {country.section5.stepsHeading}
                  </h4>
                  <ol className="space-y-2 text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-[1.65]">
                    {country.section5.steps.map((step, idx) => {
                      const stepKey = `${country.id}-s5-step${idx}`;
                      const isChecked = !!checkedItems[stepKey];
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() => handleToggleItem(stepKey)}
                            aria-pressed={isChecked}
                            className={`group/step w-full flex items-start gap-3.5 text-left px-2.5 py-2 -mx-2.5 rounded-lg transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] active:scale-[0.995] ${
                              isChecked
                                ? 'bg-[#EFF6FF]/80 dark:bg-[#1E3A8A]/25 text-[#0F172A] dark:text-[#F8FAFC]'
                                : 'hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/60 hover:translate-x-0.5'
                            }`}
                          >
                            <span
                              className={`font-mono tabular-nums text-xs font-semibold rounded-md w-6 h-6 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                                isChecked
                                  ? 'bg-[#0F766E] dark:bg-[#14B8A6] text-white'
                                  : 'text-[#1D4ED8] dark:text-[#93C5FD] bg-[#EFF6FF] dark:bg-[#1E3A8A]/45 border border-[#DBEAFE] dark:border-[#1E40AF] group-hover/step:bg-[#1D4ED8] group-hover/step:text-white dark:group-hover/step:bg-[#2563EB] group-hover/step:scale-110'
                              }`}
                            >
                              {isChecked ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                            </span>
                            <span className="min-w-0 transition-colors duration-200 group-hover/step:text-[#0F172A] dark:group-hover/step:text-[#F8FAFC]">
                              <RichText text={step} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* Key costs */}
                <div className="lg:col-span-5 lg:border-l lg:border-[#E2E8F0] dark:lg:border-[#1E293B] lg:pl-8 pt-5 lg:pt-0 border-t lg:border-t-0 border-[#E2E8F0] dark:border-[#1E293B]">
                  <h4 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-3.5">
                    {country.section5.costsHeading}
                  </h4>
                  <ul className="space-y-2 text-[15px] text-[#334155] dark:text-[#CBD5E1] leading-[1.65]">
                    {country.section5.costs.map((cost, idx) => {
                      const costKey = `${country.id}-s5-cost${idx}`;
                      const isChecked = !!checkedItems[costKey];
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() => handleToggleItem(costKey)}
                            aria-pressed={isChecked}
                            className={`group/cost w-full flex items-start gap-3 text-left px-2.5 py-2 -mx-2.5 rounded-lg transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] active:scale-[0.995] ${
                              isChecked
                                ? 'bg-[#F0FDFA] dark:bg-[#134E4A]/35 text-[#0F172A] dark:text-[#F8FAFC]'
                                : 'hover:bg-[#F8FAFC] dark:hover:bg-[#1E293B]/60 hover:translate-x-0.5'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-[10px] w-2 h-2 rounded-full shrink-0 transition-all duration-200 ${
                                isChecked
                                  ? 'bg-[#0F766E] dark:bg-[#2DD4BF] scale-125'
                                  : 'bg-[#0F766E]/60 dark:bg-[#2DD4BF]/60 group-hover/cost:bg-[#0F766E] dark:group-hover/cost:bg-[#2DD4BF] group-hover/cost:scale-125'
                              }`}
                            />
                            <span className="min-w-0 transition-colors duration-200 group-hover/cost:text-[#0F172A] dark:group-hover/cost:text-[#F8FAFC]">
                              <RichText text={cost} />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </article>
          )}
        </div>
      </motion.div>
    </section>
  );
};
