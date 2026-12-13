import { Fragment, useEffect, useRef, useState } from 'react';
import { GLOSSARY_MAP, GLOSSARY_TERMS } from '../constants/glossary';

interface GlossaryTextProps {
  text: string;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SORTED_TERMS = [...GLOSSARY_TERMS]
  .map((e) => e.term)
  .sort((a, b) => b.length - a.length);

const TERM_REGEX = new RegExp(`(${SORTED_TERMS.map(escapeRegExp).join('|')})`, 'g');

function GlossaryTermBadge({ term }: { term: string }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const entry = GLOSSARY_MAP[term];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  if (!entry) return <>{term}</>;

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={`${term}の意味を見る`}
        className="inline cursor-help border-b-2 border-dotted border-indigo-400 font-semibold text-indigo-950 transition hover:border-pink-500 hover:bg-indigo-50/70"
      >
        {term}
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-xl border border-indigo-200 bg-indigo-950 px-3.5 py-2.5 text-left text-xs leading-relaxed font-normal text-white shadow-lg"
        >
          <span className="block font-bold text-lime-300">{entry.term} とは</span>
          <span className="mt-1 block text-indigo-50">{entry.meaning}</span>
        </span>
      )}
    </span>
  );
}

/**
 * 文章中の専門語や硬めの言葉を自動検出し、ホバー・クリックでやさしい説明を表示する
 */
export function GlossaryText({ text }: GlossaryTextProps) {
  if (!text) return null;
  const parts = text.split(TERM_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        if (GLOSSARY_MAP[part]) {
          return <GlossaryTermBadge key={`${part}-${idx}`} term={part} />;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
