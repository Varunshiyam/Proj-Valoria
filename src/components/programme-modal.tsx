'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  X,
  Scale,
  Search,
  ChevronRight,
  ShieldCheck,
  Award,
  FileText,
  Landmark,
} from 'lucide-react';
import {
  PROGRAMME_FRAMEWORKS,
  type ProgrammeBlock,
  type ProgrammeId,
  type ProgrammeSection,
} from '@/data/programme-frameworks';
import { ValoriaLogo } from './valoria-logo';
import { cn } from '@/lib/utils';

export interface ProgrammeModalProps {
  programmeId: ProgrammeId | null;
  onClose: () => void;
}

function renderBlock(block: ProgrammeBlock, key: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p
          key={key}
          className="text-xs sm:text-[13.5px] leading-[1.75] text-neutral-300/90 font-normal"
        >
          {block.text}
        </p>
      );

    case 'bullets':
      return (
        <ul key={key} className="flex flex-col gap-2 pl-1">
          {block.items?.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-[1.7] text-neutral-300/90"
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 rounded-full bg-amber-400/80 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'numbered':
      return (
        <ol key={key} className="flex flex-col gap-2 pl-1">
          {block.items?.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-xs sm:text-[13.5px] leading-[1.7] text-neutral-300/90"
            >
              <span className="mt-0.5 min-w-[1.5rem] font-mono text-[11px] font-semibold text-amber-300/90 tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );

    case 'callout':
      return (
        <div
          key={key}
          className="my-1 rounded-xl border border-amber-400/25 bg-amber-500/[0.06] px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <Award className="size-4 text-amber-300 shrink-0" />
            <div>
              {block.label && (
                <span className="block font-mono text-[10px] uppercase tracking-widest text-amber-300/80">
                  {block.label}
                </span>
              )}
              <span className="text-xs sm:text-sm font-semibold text-white tracking-tight">
                {block.text}
              </span>
            </div>
          </div>
        </div>
      );

    case 'table':
      return (
        <div
          key={key}
          className="my-2 overflow-hidden rounded-xl border border-white/[0.1] bg-black/40"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.04]">
                {block.headers?.map((header, idx) => (
                  <th
                    key={idx}
                    scope="col"
                    className={cn(
                      'px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-200/90',
                      idx === (block.headers?.length ?? 0) - 1 && 'text-right'
                    )}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {block.rows?.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="transition-colors hover:bg-white/[0.03]"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={cn(
                        'px-4 py-3 text-xs sm:text-[13.5px]',
                        cIdx === 0
                          ? 'font-mono font-semibold text-white'
                          : 'text-right font-mono font-medium text-neutral-200 tabular-nums'
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

function sectionMatchesQuery(section: ProgrammeSection, q: string): boolean {
  if (!q) return true;
  const query = q.toLowerCase();
  if (
    section.title.toLowerCase().includes(query) ||
    section.number.toLowerCase().includes(query)
  ) {
    return true;
  }
  const blockText = (blocks: ProgrammeBlock[]) =>
    blocks.some(
      (b) =>
        b.text?.toLowerCase().includes(query) ||
        b.items?.some((item) => item.toLowerCase().includes(query)) ||
        b.rows?.some((row) => row.some((cell) => cell.toLowerCase().includes(query)))
    );
  if (blockText(section.blocks)) return true;
  return Boolean(
    section.subsections?.some(
      (sub) =>
        sub.title.toLowerCase().includes(query) ||
        sub.code?.toLowerCase().includes(query) ||
        blockText(sub.blocks)
    )
  );
}

export function ProgrammeModal({ programmeId, onClose }: ProgrammeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const readerScrollRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  const framework = programmeId ? PROGRAMME_FRAMEWORKS[programmeId] : null;
  const isOpen = Boolean(framework);

  const filteredSections = useMemo(() => {
    if (!framework) return [];
    return framework.sections.filter((s) => sectionMatchesQuery(s, searchQuery.trim()));
  }, [framework, searchQuery]);

  // Synchronize React open state with native <dialog> top-layer modal
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      queueMicrotask(() => {
        setSearchQuery('');
        if (framework?.sections[0]) {
          setActiveSectionId(framework.sections[0].id);
        }
        if (readerScrollRef.current) {
          readerScrollRef.current.scrollTop = 0;
        }
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, framework]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const container = readerScrollRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(`[data-clause-id="${sectionId}"]`);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="programme-modal-title"
      onClose={onClose}
      className="valoria-programme-dialog m-auto w-[calc(100%-1.25rem)] sm:w-[calc(100%-3rem)] max-w-6xl h-[92vh] max-h-[900px] bg-transparent p-0 border-0 outline-none open:flex flex-col overflow-visible"
    >
      {framework && (
        <motion.div
          key={framework.id}
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="relative flex flex-col w-full h-full rounded-3xl sm:rounded-[32px] border border-white/[0.14] bg-[#080a10]/95 backdrop-blur-3xl shadow-[0_28px_90px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden text-neutral-100 select-none"
        >
          {/* Subtle Top Specular Legal Brass/Ivory Rim Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/45 to-transparent"
          />

          {/* Modal Header */}
          <header className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-white/[0.08] bg-black/50 backdrop-blur-xl">
            <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div className="w-24 sm:w-28 text-white shrink-0">
                <ValoriaLogo />
              </div>
              <div className="h-5 w-px bg-white/15 hidden sm:block shrink-0" />
              <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono tracking-widest text-amber-200/85 uppercase truncate">
                <Scale className="size-3.5 text-amber-300 shrink-0" />
                <span className="truncate">Programmes &amp; Legal Charter</span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {framework.documentVersion && (
                <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full border border-amber-400/25 bg-amber-400/[0.06] font-mono text-[10.5px] uppercase tracking-wider text-amber-200/90">
                  Ver. {framework.documentVersion}
                </span>
              )}
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close programme framework window"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.14] text-neutral-200 hover:text-white text-xs font-medium transition cursor-pointer active:scale-[0.98]"
              >
                <span>Close</span>
                <X className="size-3.5" />
              </button>
            </div>
          </header>

          {/* Modal Body: Clause Navigator Sidebar + Legal Dossier Reader */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
            {/* Left Column: Clause Table of Contents & Search */}
            <aside className="w-full md:w-72 lg:w-80 shrink-0 border-b md:border-b-0 md:border-r border-white/[0.08] bg-[#06070c]/85 flex flex-col p-4 sm:p-5 max-h-52 md:max-h-none overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.16)_transparent]">
              {/* Clause Search */}
              <div className="relative mb-4 shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-neutral-500" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter clauses or keywords…"
                  aria-label="Filter clauses or keywords"
                  className="w-full min-h-[38px] pl-9 pr-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.04] text-xs text-white placeholder:text-neutral-500 focus:border-amber-300/40 focus:ring-2 focus:ring-amber-300/15 focus:outline-none transition font-sans"
                />
              </div>

              <div className="px-2 mb-2 text-[10.5px] font-mono uppercase tracking-widest text-neutral-400 font-semibold flex items-center justify-between">
                <span>Document Clauses</span>
                <span className="text-neutral-500 font-normal">
                  {filteredSections.length} Articles
                </span>
              </div>

              <nav aria-label="Programme clauses" className="flex flex-col gap-1">
                {filteredSections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={cn(
                        'group min-h-[40px] flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs font-medium transition cursor-pointer',
                        isActive
                          ? 'bg-amber-400/[0.1] text-white border border-amber-300/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                          : 'text-neutral-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            'font-mono text-[10.5px] tabular-nums shrink-0 w-5',
                            isActive ? 'text-amber-300' : 'text-neutral-500 group-hover:text-neutral-300'
                          )}
                        >
                          {section.number.padStart(2, '0')}
                        </span>
                        <span className="truncate">{section.title}</span>
                      </div>
                      <ChevronRight
                        className={cn(
                          'size-3.5 shrink-0 transition-transform',
                          isActive ? 'opacity-100 translate-x-0.5 text-amber-300' : 'opacity-0 text-neutral-500'
                        )}
                      />
                    </button>
                  );
                })}
                {filteredSections.length === 0 && (
                  <p className="px-3 py-4 text-xs text-neutral-500 font-mono">
                    No matching clauses found.
                  </p>
                )}
              </nav>

              {/* Legal Notice Footer in Sidebar */}
              <div className="hidden md:flex mt-auto pt-5 border-t border-white/[0.06] text-[11px] text-neutral-500 flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-neutral-300 font-mono text-[10.5px]">
                  <ShieldCheck className="size-3.5 text-amber-300 shrink-0" />
                  <span>Governing Law: India</span>
                </div>
                <p className="text-[10.5px] leading-relaxed text-neutral-500">
                  Official Valoria Technology programme governance charter and terms of engagement.
                </p>
              </div>
            </aside>

            {/* Right Column: Official Legal Document Reader */}
            <main className="flex-1 flex flex-col min-h-0 bg-[#0b0d15]/60 overflow-hidden select-text">
              <div
                ref={readerScrollRef}
                className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent]"
              >
                <div className="max-w-3xl mx-auto flex flex-col gap-9 pb-12">
                  {/* Official Legal Document Header */}
                  <div className="border-b border-white/[0.1] pb-7">
                    <div className="flex flex-wrap items-center gap-2 mb-3.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold bg-amber-400/[0.08] border border-amber-300/25 text-amber-200">
                        <Landmark className="size-3 text-amber-300" />
                        <span>{framework.badgeText}</span>
                      </span>
                      {framework.documentVersion && (
                        <>
                          <span className="text-neutral-600 text-xs font-mono">·</span>
                          <span className="text-xs font-mono text-neutral-400">
                            Document Version {framework.documentVersion}
                          </span>
                        </>
                      )}
                    </div>

                    <h1
                      id="programme-modal-title"
                      className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white font-sans"
                    >
                      {framework.documentTitle}
                    </h1>
                    <p className="mt-2 text-sm sm:text-base font-medium text-neutral-300 leading-relaxed">
                      {framework.subtitle}
                    </p>

                    {/* Structured Legal Metadata Specification Grid */}
                    <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-white/[0.08] bg-black/35 p-4 sm:p-5">
                      {framework.metadata.map((field) => (
                        <div
                          key={field.label}
                          className="flex flex-col gap-0.5 border-l border-amber-300/30 pl-3"
                        >
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                            {field.label}
                          </dt>
                          <dd className="text-xs sm:text-[13px] font-medium text-neutral-100 leading-snug">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Document Articles & Clauses */}
                  <div className="flex flex-col gap-9">
                    {filteredSections.map((section) => (
                      <section
                        key={section.id}
                        data-clause-id={section.id}
                        className="scroll-mt-6 flex flex-col gap-4 border-b border-white/[0.06] pb-8 last:border-b-0"
                      >
                        <div className="flex items-baseline gap-3 border-l-2 border-amber-300/75 pl-3.5">
                          <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums shrink-0">
                            § {section.number}
                          </span>
                          <h2 className="text-base sm:text-lg font-semibold tracking-tight text-white font-sans">
                            {section.title}
                          </h2>
                        </div>

                        {section.blocks.length > 0 && (
                          <div className="flex flex-col gap-3 pl-3.5">
                            {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                          </div>
                        )}

                        {section.subsections && section.subsections.length > 0 && (
                          <div className="flex flex-col gap-5 pl-3.5 mt-1">
                            {section.subsections.map((sub) => (
                              <div
                                key={sub.id}
                                className="flex flex-col gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5"
                              >
                                <h3 className="text-sm sm:text-[15px] font-semibold text-white tracking-tight flex items-baseline gap-2">
                                  {sub.code && (
                                    <span className="font-mono text-xs text-amber-300/90 shrink-0">
                                      {sub.code}
                                      {sub.code.includes('.') ? '' : '.'}
                                    </span>
                                  )}
                                  <span>{sub.title}</span>
                                </h3>
                                <div className="flex flex-col gap-2.5">
                                  {sub.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </section>
                    ))}
                  </div>

                  {/* Official Declaration Sign-Off & Document Control Seal */}
                  <div className="rounded-2xl border border-amber-300/20 bg-black/50 p-5 sm:p-6 flex flex-col gap-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                      <div>
                        <p className="font-mono text-xs font-bold tracking-widest text-white uppercase">
                          {framework.declaration.organization}
                        </p>
                        <p className="text-xs italic text-neutral-400 mt-0.5">
                          {framework.declaration.tagline}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full border border-white/[0.1] bg-white/[0.04] font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                        <FileText className="size-3 text-amber-300" />
                        <span>Official Record</span>
                      </span>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                      {framework.declaration.fields.map((f) => (
                        <div key={f.label} className="flex flex-col gap-0.5">
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                            {f.label}
                          </dt>
                          <dd className="text-neutral-200 font-medium">{f.value}</dd>
                        </div>
                      ))}
                    </dl>

                    {framework.declaration.controlNote && (
                      <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-1.5">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300/85">
                          Document Control Note
                        </span>
                        <p className="text-xs leading-relaxed text-neutral-400">
                          {framework.declaration.controlNote}
                        </p>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <p className="text-[11px] text-neutral-500">
                        Official inquiries:{' '}
                        <a
                          href="mailto:hr@valoriatech.page"
                          className="text-amber-200/90 hover:underline font-mono"
                        >
                          hr@valoriatech.page
                        </a>
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="min-h-[44px] px-5 py-2 rounded-full border border-white/15 bg-white/[0.08] hover:bg-white/[0.15] text-xs font-semibold text-white transition active:scale-[0.98] cursor-pointer shrink-0"
                      >
                        Close Document
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}

export default ProgrammeModal;
