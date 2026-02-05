'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Unified timeline data (images + video merged chronologically)       */
/* ------------------------------------------------------------------ */

interface TimelineEvent {
  date: string;       // e.g. "Apr 2022"
  sortKey: number;    // for ordering (YYYYMM)
  title: string;
  description: string;
  type: 'image' | 'video' | 'both';
  impact: string;     // one-line "why it mattered"
  exampleNote?: string; // what example image/video would show
  exampleImage?: string; // path to generated example
  exampleModel?: string; // model used for this example
  exampleVideo?: string; // path to generated video example
  exampleVideoModel?: string; // model used for this video
  exampleVideoNote?: string; // caption for the video
}

const events: TimelineEvent[] = [
  {
    date: 'Apr 2022',
    sortKey: 202204,
    title: 'DALL-E 2',
    description: 'OpenAI apre l\'accesso pubblico: per la prima volta chiunque può generare immagini da una descrizione testuale. I risultati sono impressionanti per l\'epoca, ma ancora lontani dal fotorealismo.',
    type: 'image',
    impact: 'Primo accesso pubblico alla generazione immagini AI',
  },
  {
    date: 'Lug 2022',
    sortKey: 202207,
    title: 'Midjourney Beta',
    description: 'Nasce su Discord il tool che diventerà sinonimo di arte AI. I risultati sono stilizzati e creativi, ma non realistici. L\'interfaccia via chat Discord è unica.',
    type: 'image',
    impact: 'L\'arte AI diventa un fenomeno culturale',
  },
  {
    date: 'Ago 2022',
    sortKey: 202208,
    title: 'Stable Diffusion open source',
    description: 'Stability AI rilascia i pesi del modello: nasce l\'era open source della generazione immagini. Migliaia di varianti e fine-tune emergono in pochi mesi.',
    type: 'image',
    impact: 'Rivoluzione open source: chiunque può addestrare modelli',
    exampleNote: 'Qualità tipica del 2022: dettagli imprecisi, artefatti visibili, testo sul cartello illeggibile',
    exampleImage: '/modulo-h/timeline/sd15-2022.jpg',
    exampleModel: 'Stable Diffusion 1.5',
  },
  {
    date: 'Mar 2023',
    sortKey: 202303,
    title: 'Midjourney v5 — il salto al realismo',
    description: 'Per la prima volta, le immagini generate sono quasi indistinguibili da foto reali. Le mani migliorano drasticamente. L\'AI visual diventa uno strumento professionale.',
    type: 'image',
    impact: 'Le immagini AI diventano "credibili" per la prima volta',
  },
  {
    date: 'Nov 2023',
    sortKey: 202311,
    title: 'DALL-E 3 in ChatGPT',
    description: 'La generazione immagini si integra nella chat: basta descrivere quello che volete in linguaggio naturale, senza parametri tecnici. Abbassa la soglia d\'ingresso per tutti.',
    type: 'image',
    impact: 'Generare immagini diventa semplice come scrivere un messaggio',
    exampleNote: 'Salto di qualità evidente: dettagli più fini, composizione migliore, ma testo ancora impreciso',
    exampleImage: '/modulo-h/timeline/sdxl-2023.jpg',
    exampleModel: 'SDXL',
  },
  {
    date: 'Feb 2024',
    sortKey: 202402,
    title: 'Sora preview — lo shock del video AI',
    description: 'OpenAI mostra video di un minuto fotorealistici generati da testo. Il mondo rimane a bocca aperta. Non è ancora accessibile al pubblico, ma cambia le aspettative di tutti.',
    type: 'video',
    impact: 'Il video AI passa da "impossibile" a "inevitabile"',
    exampleVideo: '/modulo-h/timeline/video-svd-2023.mp4',
    exampleVideoModel: 'Stable Video Diffusion',
    exampleVideoNote: 'Il meglio accessibile al pubblico quando Sora venne mostrato: movimenti incerti, coerenza limitata',
  },
  {
    date: 'Giu 2024',
    sortKey: 202406,
    title: 'Kling — il primo video AI accessibile',
    description: 'Kuaishou rilascia Kling: il primo tool di video AI realmente usabile dal pubblico. Clip brevi (5 secondi), ma funziona davvero. Text-to-video e image-to-video.',
    type: 'video',
    impact: 'Il video AI diventa accessibile a tutti per la prima volta',
    exampleVideo: '/modulo-h/timeline/video-kling16-2024.mp4',
    exampleVideoModel: 'Kling 1.6',
    exampleVideoNote: 'Primo video AI usabile: movimenti più fluidi, coerenza temporale migliorata',
  },
  {
    date: 'Ago 2024',
    sortKey: 202408,
    title: 'FLUX — nuovo standard qualità immagini',
    description: 'Black Forest Labs (fondatori ex Stability AI) rilascia FLUX: qualità superiore, velocità maggiore. Viene adottato rapidamente da Leonardo, Freepik, Krea e molte altre piattaforme.',
    type: 'image',
    impact: 'Il modello open-ish più adottato al mondo',
    exampleNote: 'Qualità fotografica convincente, illuminazione naturale, testo quasi leggibile',
    exampleImage: '/modulo-h/timeline/flux1dev-2024.jpg',
    exampleModel: 'FLUX.1 [dev]',
  },
  {
    date: 'Nov 2024',
    sortKey: 202411,
    title: 'Ideogram 2.0 — testo leggibile nelle immagini',
    description: 'Finalmente un modello che scrive testo leggibile e corretto dentro le immagini generate. Un problema irrisolto per anni viene superato.',
    type: 'image',
    impact: 'Risolto il problema storico del testo nelle immagini AI',
    exampleNote: 'Testo finalmente leggibile e corretto: "PASTA DEL GIORNO" sul cartello',
    exampleImage: '/modulo-h/timeline/ideogram-2024.png',
    exampleModel: 'Ideogram V2',
  },
  {
    date: 'Mar 2025',
    sortKey: 202503,
    title: 'GPT-4o Image — addio DALL-E',
    description: 'OpenAI integra la generazione immagini direttamente nel modello multimodale GPT-4o. Non è più un tool separato: il modello "capisce" e "crea" immagini nativamente.',
    type: 'image',
    impact: 'La generazione immagini diventa nativa nei modelli linguistici',
    exampleNote: 'Fotorealismo nativo: il modello capisce e genera immagini come parte del linguaggio',
    exampleImage: '/modulo-h/timeline/gptimage-2025.png',
    exampleModel: 'GPT Image 1',
  },
  {
    date: 'Mag 2025',
    sortKey: 202505,
    title: 'Veo 3 — video con audio nativo',
    description: 'Google lancia Veo 3: per la prima volta i video AI vengono generati con audio coerente e integrato. Passi, voci ambientali, musica: tutto generato insieme al video.',
    type: 'video',
    impact: 'Il video AI non è più muto: audio generato nativamente',
    exampleVideo: '/modulo-h/timeline/video-veo3-2025.mp4',
    exampleVideoModel: 'Veo 3',
    exampleVideoNote: 'Video con audio nativo: suoni ambientali, dialoghi e musica generati insieme al video',
  },
  {
    date: 'Dic 2025',
    sortKey: 202512,
    title: 'Sora 2 + Runway Gen-4.5',
    description: 'Due giganti del video AI alzano l\'asticella insieme: clip più lunghe (fino a 20s), migliore coerenza temporale, movimenti camera complessi.',
    type: 'video',
    impact: 'Il video AI si avvicina alla qualità televisiva',
    exampleVideo: '/modulo-h/timeline/video-hailuo-2025.mp4',
    exampleVideoModel: 'Hailuo 02',
    exampleVideoNote: 'Qualità fine 2025: movimenti naturali, fisica credibile, coerenza temporale solida',
  },
  {
    date: 'Gen 2026',
    sortKey: 202601,
    title: 'Google Flow — suite cinematografica AI',
    description: 'Google lancia Flow: una suite completa per il filmmaking AI, dal concept allo storyboard al montaggio. Non un singolo modello, ma un intero workflow.',
    type: 'video',
    impact: 'Dall\'immagine singola alla produzione video completa',
  },
  {
    date: 'Feb 2026',
    sortKey: 202602,
    title: 'Kling 3.0 — multi-shot 15 secondi',
    description: 'Video di 15 secondi con più inquadrature e transizioni automatiche. Il video AI si avvicina alla produzione reale per brevi contenuti.',
    type: 'video',
    impact: 'Video multi-scena generati automaticamente',
    exampleVideo: '/modulo-h/timeline/video-kling3-2026.mp4',
    exampleVideoModel: 'Kling 3.0',
    exampleVideoNote: 'Lo stato dell\'arte 2026: movimenti fluidi, inquadrature multiple, qualità cinematografica',
  },
];

/* ------------------------------------------------------------------ */
/*  Comparison data: 2022 vs 2026                                       */
/* ------------------------------------------------------------------ */

const comparison = [
  { aspect: 'Mani / dita', then: 'Deformate, 6-7 dita', now: 'Anatomicamente corrette' },
  { aspect: 'Testo nelle immagini', then: 'Illeggibile, simboli casuali', now: 'Leggibile e accurato' },
  { aspect: 'Volti', then: 'Inquietanti (uncanny valley)', now: 'Fotorealistici' },
  { aspect: 'Video AI', then: 'Non esisteva', now: '15s multi-shot con audio' },
  { aspect: 'Tempo generazione', then: 'Minuti per immagine', now: 'Secondi per immagine' },
  { aspect: 'Costo', then: 'API costose, poche opzioni free', now: 'Molte opzioni gratuite' },
];

/* ------------------------------------------------------------------ */
/*  Type badge                                                          */
/* ------------------------------------------------------------------ */

function TypeBadge({ type }: { type: 'image' | 'video' | 'both' }) {
  const config = {
    image: { bg: 'rgba(139,92,246,0.12)', color: '#8b5cf6', label: 'Immagine' },
    video: { bg: 'rgba(6,182,212,0.12)', color: '#06b6d4', label: 'Video' },
    both: { bg: 'rgba(249,115,22,0.12)', color: '#f97316', label: 'Img + Video' },
  };
  const c = config[type];
  return (
    <span
      className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
      style={{ background: c.bg, color: c.color }}
    >
      {c.label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function HistoryTimeline() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = events[selectedIdx];

  // Calculate year positions for the slider track labels
  const years = [2022, 2023, 2024, 2025, 2026];

  return (
    <div className="space-y-16">
      {/* Slider timeline */}
      <AnimatedSection>
        <div className="glass-card p-6 md:p-8">
          {/* Slider FIRST — stays fixed at top */}
          <div className="relative mb-8">
            {/* Year labels */}
            <div className="flex justify-between mb-2 px-1">
              {years.map((y) => (
                <span key={y} className="text-xs font-mono text-[var(--text-muted)]">{y}</span>
              ))}
            </div>

            {/* Dots showing all events on the track */}
            <div className="relative h-2 mb-2">
              <div className="absolute inset-0 rounded-full" style={{
                background: 'linear-gradient(to right, #a78bfa, #f97316, #06b6d4, #22c55e, #ec4899)',
                opacity: 0.2,
              }} />
              {events.map((evt, idx) => {
                const pct = (idx / (events.length - 1)) * 100;
                return (
                  <button
                    key={evt.sortKey}
                    onClick={() => setSelectedIdx(idx)}
                    className="absolute w-3 h-3 rounded-full -translate-x-1/2 -translate-y-[2px] transition-all duration-200 cursor-pointer"
                    style={{
                      left: `${pct}%`,
                      background: idx === selectedIdx
                        ? 'var(--accent-primary)'
                        : evt.type === 'video'
                          ? '#06b6d4'
                          : '#8b5cf6',
                      transform: `translateX(-50%) translateY(-2px) scale(${idx === selectedIdx ? 1.5 : 1})`,
                      boxShadow: idx === selectedIdx ? '0 0 0 4px rgba(249,115,22,0.3)' : 'none',
                    }}
                    title={evt.title}
                  />
                );
              })}
            </div>

            {/* Range input */}
            <input
              type="range"
              min={0}
              max={events.length - 1}
              value={selectedIdx}
              onChange={(e) => setSelectedIdx(Number(e.target.value))}
              className="w-full cursor-pointer"
              style={{
                accentColor: 'var(--accent-primary)',
                height: '2px',
                opacity: 0,
                position: 'relative',
                top: '-14px',
                marginBottom: '-14px',
              }}
            />

            {/* Navigation + counter */}
            <div className="flex justify-between items-center mt-2">
              <button
                onClick={() => setSelectedIdx(Math.max(0, selectedIdx - 1))}
                disabled={selectedIdx === 0}
                className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-30 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                &larr; Precedente
              </button>
              <span className="text-xs text-[var(--text-muted)]">
                {selectedIdx + 1} / {events.length}
              </span>
              <button
                onClick={() => setSelectedIdx(Math.min(events.length - 1, selectedIdx + 1))}
                disabled={selectedIdx === events.length - 1}
                className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-30 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                Successivo &rarr;
              </button>
            </div>
          </div>

          {/* Event content BELOW — variable height doesn't shift the slider */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="text-sm font-mono font-semibold text-[var(--accent-primary)] mb-1">
                    {current.date}
                  </p>
                  <h4 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">
                    {current.title}
                  </h4>
                </div>
                <TypeBadge type={current.type} />
              </div>

              <p className="text-[var(--text-secondary)] mb-4">
                {current.description}
              </p>

              <div className="p-3 rounded-lg" style={{
                background: 'rgba(249, 115, 22, 0.06)',
                border: '1px solid rgba(249, 115, 22, 0.15)',
              }}>
                <p className="text-sm">
                  <strong style={{ color: 'var(--accent-primary)' }}>Perché conta:</strong>{' '}
                  <span className="text-[var(--text-secondary)]">{current.impact}</span>
                </p>
              </div>

              {/* Example image */}
              {current.exampleImage && (
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                      Stesso prompt, generato con {current.exampleModel}
                    </span>
                  </div>
                  <img
                    src={current.exampleImage}
                    alt={`Esempio generato con ${current.exampleModel}`}
                    className="w-full rounded-xl object-cover"
                    style={{ aspectRatio: '4/3', border: '2px solid var(--border-subtle)' }}
                    loading="lazy"
                  />
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.375rem', fontStyle: 'italic' }}>
                    {current.exampleNote}
                  </p>
                </div>
              )}
              {/* Example video */}
              {current.exampleVideo && (
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                      Stesso prompt, generato con {current.exampleVideoModel}
                    </span>
                  </div>
                  <video
                    src={current.exampleVideo}
                    controls
                    playsInline
                    muted
                    loop
                    preload="metadata"
                    className="w-full rounded-xl"
                    style={{ aspectRatio: '16/9', border: '2px solid var(--border-subtle)', background: '#000' }}
                  />
                  {current.exampleVideoNote && (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.375rem', fontStyle: 'italic' }}>
                      {current.exampleVideoNote}
                    </p>
                  )}
                </div>
              )}

              {/* Placeholder for events without image or video */}
              {current.exampleNote && !current.exampleImage && !current.exampleVideo && (
                <div className="mt-4 w-full aspect-[16/7] bg-[var(--bg-elevated)] border-2 border-dashed border-[var(--border-default)] rounded-xl flex items-center justify-center">
                  <p className="text-xs text-[var(--text-muted)] text-center px-4">
                    [Esempio: {current.exampleNote}]
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Legend */}
          <div className="flex gap-4 justify-center mt-6 text-xs">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#8b5cf6' }} />
              <span className="text-[var(--text-muted)]">Immagini</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#06b6d4' }} />
              <span className="text-[var(--text-muted)]">Video</span>
            </span>
          </div>
        </div>
      </AnimatedSection>

      {/* 2022 vs 2026 visual comparison */}
      <AnimatedSection delay={0.1}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
          2022 vs 2026: quanto è cambiato?
        </h3>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
          Lo stesso prompt — <span className="font-mono" style={{ fontSize: '0.85rem' }}>&ldquo;A young Italian man eating spaghetti at a small trattoria&rdquo;</span> — generato con modelli di epoche diverse.
        </p>

        {/* Side-by-side image comparison */}
        <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            {/* 2022 */}
            <div>
              <div className="rounded-xl overflow-hidden relative" style={{ border: '2px solid var(--color-error)' }}>
                <span className="absolute top-3 left-3 z-10 font-bold uppercase tracking-wider rounded-full" style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', background: 'var(--color-error)', color: '#fff' }}>
                  2022
                </span>
                <img
                  src="/modulo-h/timeline/sd15-2022.jpg"
                  alt="Stable Diffusion 1.5 (2022)"
                  className="w-full object-cover"
                  style={{ aspectRatio: '4/3' }}
                  loading="lazy"
                />
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', textAlign: 'center' }}>
                <strong style={{ color: 'var(--text-secondary)' }}>Stable Diffusion 1.5</strong> — lo stato dell&apos;arte nel 2022
              </p>
            </div>

            {/* 2026 */}
            <div>
              <div className="rounded-xl overflow-hidden relative" style={{ border: '2px solid var(--color-success)' }}>
                <span className="absolute top-3 left-3 z-10 font-bold uppercase tracking-wider rounded-full" style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', background: 'var(--color-success)', color: '#fff' }}>
                  2026
                </span>
                <img
                  src="/modulo-h/timeline/imagen4-2026.png"
                  alt="Imagen 4 Ultra (2026)"
                  className="w-full object-cover"
                  style={{ aspectRatio: '4/3' }}
                  loading="lazy"
                />
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem', textAlign: 'center' }}>
                <strong style={{ color: 'var(--text-secondary)' }}>Imagen 4 Ultra</strong> — lo stato dell&apos;arte nel 2026
              </p>
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="glass-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-subtle)' }}>
                <th className="text-left px-5 py-3 font-semibold text-[var(--text-primary)]">Aspetto</th>
                <th className="text-left px-5 py-3 font-semibold" style={{ color: 'var(--color-error)' }}>2022</th>
                <th className="text-left px-5 py-3 font-semibold" style={{ color: 'var(--color-success)' }}>2026</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.aspect} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td className="px-5 py-3 font-medium text-[var(--text-primary)]">{row.aspect}</td>
                  <td className="px-5 py-3 text-[var(--text-muted)]">{row.then}</td>
                  <td className="px-5 py-3 text-[var(--color-success)]">{row.now}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimatedSection>
    </div>
  );
}
