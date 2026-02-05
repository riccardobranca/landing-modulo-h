'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface ModelResult {
  src: string;
  model: string;
  maker: string;
  characteristic: string;
  color: string;
}

const sharedPrompt =
  'A young woman in a vintage bookshop, golden afternoon light streaming through dusty windows, surrounded by towering bookshelves, reading a leather-bound book, cinematic photography, warm color palette, shallow depth of field';

const models: ModelResult[] = [
  {
    src: '/modulo-h/confronti/model-comparison-imagen4.png',
    model: 'Imagen 4 Ultra',
    maker: 'Google',
    characteristic:
      'Fotorealismo estremo con dettagli fini. Eccelle nella resa di texture, illuminazione naturale e composizioni fotografiche.',
    color: '#4285F4',
  },
  {
    src: '/modulo-h/confronti/model-comparison-flux2pro.png',
    model: 'FLUX 2 Pro',
    maker: 'Black Forest Labs',
    characteristic:
      'Aderenza precisa al prompt e gestione accurata dei dettagli. Ottimo equilibrio tra creatività e fedeltà alla descrizione.',
    color: '#8b5cf6',
  },
  {
    src: '/modulo-h/confronti/model-comparison-seedream45.png',
    model: 'Seedream 4.5',
    maker: 'ByteDance',
    characteristic:
      'Resa artistica con colori vividi e contrasti marcati. Tende a interpretazioni più stilizzate e cinematografiche.',
    color: '#06b6d4',
  },
  {
    src: '/modulo-h/confronti/model-comparison-ideogram2.png',
    model: 'Ideogram V2',
    maker: 'Ideogram',
    characteristic:
      'Forte gestione del testo nelle immagini e composizioni bilanciate. Stile pulito con ottima leggibilità.',
    color: '#f97316',
  },
];

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function ModelComparison() {
  return (
    <AnimatedSection>
      <div className="space-y-6">
        {/* Shared prompt */}
        <div className="code-block relative">
          <div className="flex items-center gap-2 mb-3">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--accent-primary)' }}
            >
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <span
              style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}
            >
              Stesso prompt, 4 modelli diversi
            </span>
          </div>
          <p className="font-mono leading-relaxed" style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
            &ldquo;{sharedPrompt}&rdquo;
          </p>
        </div>

        {/* 2x2 grid */}
        <StaggerContainer staggerDelay={0.08}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            {models.map((m) => (
              <StaggerItem key={m.model}>
                <div
                  className="glass-card overflow-hidden"
                  style={{ padding: 0 }}
                >
                  {/* Image */}
                  <div className="relative">
                    <img
                      src={m.src}
                      alt={`Risultato ${m.model}`}
                      className="w-full aspect-[4/3] object-cover"
                      loading="lazy"
                    />
                    {/* Model badge overlay */}
                    <div
                      className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-lg"
                      style={{
                        background: 'rgba(0,0,0,0.7)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: m.color }}
                      />
                      <span className="text-white font-semibold" style={{ fontSize: '0.8rem' }}>
                        {m.model}
                      </span>
                      <span className="text-white/50" style={{ fontSize: '0.75rem' }}>
                        {m.maker}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div style={{ padding: '0.875rem 1rem' }}>
                    <p className="leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      {m.characteristic}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>

        {/* Callout */}
        <AnimatedSection delay={0.2}>
          <div className="warning-card flex gap-4 items-start">
            <span
              className="shrink-0 mt-0.5"
              style={{ color: 'var(--accent-primary)' }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </span>
            <div className="space-y-1">
              <p
                className="font-semibold"
                style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}
              >
                Stesso prompt, modelli diversi = risultati diversi
              </p>
              <p
                className="leading-relaxed"
                style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}
              >
                Ogni modello ha il suo &quot;stile&quot; predefinito: alcuni tendono al
                fotorealismo, altri a un look più artistico. Non esiste un
                modello &quot;migliore&quot; in assoluto &mdash; la scelta dipende dal
                risultato che si vuole ottenere. Sperimentare con diversi
                modelli è parte del processo creativo.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </AnimatedSection>
  );
}
