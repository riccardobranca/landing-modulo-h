'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Item {
  id: string;
  name: string;
}

const models: Item[] = [
  { id: 'flux', name: 'FLUX 2 Pro' },
  { id: 'midjourney', name: 'Midjourney v7' },
  { id: 'gpt4o', name: 'GPT-4o Image' },
  { id: 'kling', name: 'Kling 3.0' },
  { id: 'veo', name: 'Veo 3' },
  { id: 'sd', name: 'Stable Diffusion' },
];

const interfaces: Item[] = [
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'leonardo', name: 'Leonardo' },
  { id: 'canva', name: 'Canva' },
  { id: 'higgsfield', name: 'Higgsfield' },
  { id: 'freepik', name: 'Freepik' },
  { id: 'krea', name: 'Krea' },
  { id: 'midj-web', name: 'midjourney.com' },
];

const aggregators: Item[] = [
  { id: 'falai', name: 'fal.ai' },
  { id: 'replicate', name: 'Replicate' },
  { id: 'openrouter', name: 'OpenRouter' },
];

interface Connection {
  from: string;
  to: string;
}

const connections: Connection[] = [
  // FLUX (most connected)
  { from: 'flux', to: 'leonardo' },
  { from: 'flux', to: 'higgsfield' },
  { from: 'flux', to: 'freepik' },
  { from: 'flux', to: 'krea' },
  { from: 'flux', to: 'falai' },
  { from: 'flux', to: 'replicate' },
  // Midjourney
  { from: 'midjourney', to: 'midj-web' },
  // GPT-4o
  { from: 'gpt4o', to: 'chatgpt' },
  { from: 'gpt4o', to: 'openrouter' },
  // Kling
  { from: 'kling', to: 'higgsfield' },
  { from: 'kling', to: 'freepik' },
  { from: 'kling', to: 'krea' },
  { from: 'kling', to: 'falai' },
  // Veo
  { from: 'veo', to: 'canva' },
  // Stable Diffusion
  { from: 'sd', to: 'leonardo' },
  { from: 'sd', to: 'krea' },
  { from: 'sd', to: 'replicate' },
];

/* ------------------------------------------------------------------ */
/*  Colors                                                              */
/* ------------------------------------------------------------------ */

const COLORS = {
  model: '#8b5cf6',
  interface: '#f97316',
  aggregator: '#06b6d4',
};

/* ------------------------------------------------------------------ */
/*  Column component                                                    */
/* ------------------------------------------------------------------ */

interface ColumnProps {
  title: string;
  subtitle: string;
  color: string;
  items: Item[];
  activeId: string | null;
  connectedIds: string[];
  onHover: (id: string | null) => void;
}

function Column({ title, subtitle, color, items, activeId, connectedIds, onHover }: ColumnProps) {
  return (
    <div className="flex flex-col">
      {/* Column header */}
      <div className="mb-5">
        <span
          className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3"
          style={{ background: color, color: '#fff' }}
        >
          {title}
        </span>
        <p className="text-sm text-[var(--text-muted)]">{subtitle}</p>
      </div>

      {/* Items */}
      <div className="space-y-2">
        {items.map((item) => {
          const isActive = activeId === item.id;
          const isConnected = connectedIds.includes(item.id);
          const dimmed = activeId !== null && !isActive && !isConnected;

          return (
            <motion.button
              key={item.id}
              onMouseEnter={() => onHover(item.id)}
              onMouseLeave={() => onHover(null)}
              className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200"
              style={{
                background: isActive
                  ? color
                  : isConnected
                    ? `${color}15`
                    : 'var(--bg-surface)',
                color: isActive ? '#fff' : isConnected ? color : dimmed ? 'var(--text-muted)' : 'var(--text-primary)',
                borderColor: isActive || isConnected ? color : 'var(--border-subtle)',
                opacity: dimmed ? 0.35 : 1,
              }}
              whileHover={{ x: 3 }}
            >
              {item.name}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function EcosystemLevels() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const allItems = [...models, ...interfaces, ...aggregators];

  const connectedIds: string[] = activeId
    ? connections
        .filter((c) => c.from === activeId || c.to === activeId)
        .flatMap((c) => [c.from, c.to])
        .filter((id) => id !== activeId)
    : [];

  // Find which column the active item belongs to
  const activeItem = activeId ? allItems.find((i) => i.id === activeId) : null;
  const activeInModels = models.some((m) => m.id === activeId);
  const activeInInterfaces = interfaces.some((i) => i.id === activeId);
  const activeInAggregators = aggregators.some((a) => a.id === activeId);

  return (
    <div>
      {/* Header */}
      <AnimatedSection className="mb-10">
        <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.1.5</p>
        <h3 className="heading-subsection mb-3">
          I tre livelli dell&apos;ecosistema AI Visual
        </h3>
        <p className="text-[var(--text-secondary)]">
          Per orientarsi nel mondo degli strumenti, è utile sapere che esistono tre livelli distinti.
          Non sono una gerarchia: sono <strong style={{ color: 'var(--text-primary)' }}>tre modi diversi di accedere alla stessa tecnologia</strong>.
          Passa il mouse su un elemento per vedere le connessioni.
        </p>
      </AnimatedSection>

      {/* Three columns */}
      <AnimatedSection delay={0.1}>
        <div className="glass-card p-6 md:p-8">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <Column
              title="Modelli"
              subtitle='Il "cervello" che genera. Lo stesso modello può essere disponibile su più interfacce.'
              color={COLORS.model}
              items={models}
              activeId={activeId}
              connectedIds={connectedIds}
              onHover={setActiveId}
            />
            <Column
              title="Interfacce"
              subtitle="La piattaforma con cui interagite. Ogni interfaccia può offrire uno o più modelli, con funzionalità aggiuntive."
              color={COLORS.interface}
              items={interfaces}
              activeId={activeId}
              connectedIds={connectedIds}
              onHover={setActiveId}
            />
            <Column
              title="API / Aggregatori"
              subtitle="Per sviluppatori: accesso diretto ai modelli via codice, spesso il modo più economico."
              color={COLORS.aggregator}
              items={aggregators}
              activeId={activeId}
              connectedIds={connectedIds}
              onHover={setActiveId}
            />
          </div>

          {/* Active item detail */}
          {activeItem && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-xl text-sm"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="font-semibold text-[var(--text-primary)] mb-2">
                {activeItem.name}{' '}
                <span className="font-normal text-[var(--text-muted)]">
                  {activeInModels && '\u2192 disponibile su:'}
                  {activeInInterfaces && '\u2192 offre i modelli:'}
                  {activeInAggregators && '\u2192 dà accesso a:'}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {connectedIds.map((cid) => {
                  const node = allItems.find((n) => n.id === cid);
                  if (!node) return null;
                  const isModel = models.some((m) => m.id === cid);
                  const isAgg = aggregators.some((a) => a.id === cid);
                  const c = isModel ? COLORS.model : isAgg ? COLORS.aggregator : COLORS.interface;
                  return (
                    <span
                      key={cid}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: `${c}15`,
                        color: c,
                        border: `1px solid ${c}30`,
                      }}
                    >
                      {node.name}
                    </span>
                  );
                })}
                {connectedIds.length === 0 && (
                  <span className="text-[var(--text-muted)]">Nessuna connessione mappata</span>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </AnimatedSection>

      {/* FLUX example — feedback #4: explain if results change */}
      <AnimatedSection delay={0.2} className="mt-8">
        <div className="glass-card p-6 md:p-8">
          <h4 className="font-semibold text-[var(--text-primary)] text-lg mb-2">
            Esempio: FLUX 2 Pro su 3 piattaforme
          </h4>
          <p className="text-sm text-[var(--text-secondary)] mb-5">
            Lo stesso modello, accessibile in tre modi diversi. Il &ldquo;cervello&rdquo; che genera
            l&apos;immagine è identico, ma l&apos;esperienza e il costo cambiano.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {[
              {
                name: 'Leonardo.ai',
                access: '150 crediti/giorno gratis',
                extra: 'Interfaccia visuale, editing, inpainting, upscaling integrati',
                color: COLORS.interface,
              },
              {
                name: 'Higgsfield',
                access: 'Incluso abbonamento',
                extra: 'Preset cinematografici, stili pronti, anche video',
                color: COLORS.interface,
              },
              {
                name: 'fal.ai',
                access: '$0.03/immagine via API',
                extra: 'Solo il modello "nudo", devi scrivere codice',
                color: COLORS.aggregator,
              },
            ].map((fp) => (
              <div
                key={fp.name}
                className="rounded-xl p-5"
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <p className="font-semibold text-[var(--text-primary)] mb-1">{fp.name}</p>
                <p className="text-sm font-medium mb-2" style={{ color: fp.color }}>{fp.access}</p>
                <p className="text-xs text-[var(--text-muted)]">{fp.extra}</p>
              </div>
            ))}
          </div>

          {/* Key answer to feedback #4 */}
          <div className="p-4 rounded-xl" style={{
            background: 'rgba(139, 92, 246, 0.06)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
          }}>
            <p className="text-sm text-[var(--text-secondary)]">
              <strong style={{ color: COLORS.model }}>I risultati cambiano?</strong>{' '}
              Se usate lo stesso modello con lo stesso prompt e gli stessi parametri,
              il risultato sarà molto simile su qualsiasi piattaforma (con piccole variazioni
              dovute al seed casuale). Quello che cambia è <strong>tutto il contorno</strong>:
              alcune piattaforme applicano post-processing automatico, limitano certi contenuti,
              o aggiungono funzionalità come editing e upscaling che modificano il risultato finale.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
