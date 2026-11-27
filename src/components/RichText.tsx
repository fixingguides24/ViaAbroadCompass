import React from 'react';

interface RichTextProps {
  text: string;
}

const CURRENCY_OR_THRESHOLD_RE =
  /(?:AUD|CAD|DKK|EUR|JPY|USD|AED|NPR|£)\s?\d|^\d+\s?(?:consecutive days|days|mm)/i;
const CRITICAL_RULE_RE =
  /^(?:Crucial rule:|must be in the applicant's own name|only country|at least EUR \d|increasing on 30 November 2026)/i;

function renderInlineEmphasis(segment: string, keyPrefix: string): React.ReactNode[] {
  const parts = segment.split(/(\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={key} className="italic text-[#475569] dark:text-[#94A3B8]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={key}
          className="font-mono text-[0.875em] font-medium text-[#1D4ED8] dark:text-[#93C5FD] bg-[#EFF6FF] dark:bg-[#1E3A8A]/40 px-1.5 py-0.5 rounded transition-colors duration-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export const RichText: React.FC<RichTextProps> = ({ text }) => {
  const tokens = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
          const inner = token.slice(2, -2);

          if (CURRENCY_OR_THRESHOLD_RE.test(inner)) {
            return (
              <strong
                key={idx}
                className="font-mono tabular-nums font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#134E4A]/45 px-1.5 py-0.5 rounded transition-colors duration-200"
              >
                {inner}
              </strong>
            );
          }

          if (CRITICAL_RULE_RE.test(inner)) {
            return (
              <strong
                key={idx}
                className="font-semibold text-[#B45309] dark:text-[#FBBF24] bg-[#FFFBEB] dark:bg-[#78350F]/40 px-1.5 py-0.5 rounded transition-colors duration-200"
              >
                {inner}
              </strong>
            );
          }

          if (inner.endsWith(':')) {
            return (
              <strong
                key={idx}
                className="font-semibold text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-200"
              >
                {inner}
              </strong>
            );
          }

          return (
            <strong
              key={idx}
              className="font-semibold text-[#1E3A8A] dark:text-[#93C5FD] transition-colors duration-200"
            >
              {inner}
            </strong>
          );
        }

        return <React.Fragment key={idx}>{renderInlineEmphasis(token, `t-${idx}`)}</React.Fragment>;
      })}
    </>
  );
};
