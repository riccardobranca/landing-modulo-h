'use client';

import { useState } from 'react';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Data: the 6 formula elements                                        */
/* ------------------------------------------------------------------ */

interface FormulaElement {
  label: string;
  description: string;
  color: string;
  promptPart: string;
}

const elements: FormulaElement[] = [
  {
    label: 'SOGGETTO',
    description: 'Chi o cosa appare nell\'immagine',
    color: '#8b5cf6',
    promptPart: 'A vintage brass robot with glowing blue eyes',
  },
  {
    label: 'AZIONE',
    description: 'Cosa sta facendo il soggetto',
    color: '#ec4899',
    promptPart: 'painting a colorful abstract canvas on a wooden easel',
  },
  {
    label: 'AMBIENTE',
    description: 'Dove si svolge la scena',
    color: '#06b6d4',
    promptPart: 'sunlit artist studio, paint-splattered floor, large arched windows',
  },
  {
    label: 'LUCE',
    description: 'Tipo e direzione dell\'illuminazione',
    color: '#f97316',
    promptPart: 'warm golden hour light casting long geometric shadows',
  },
  {
    label: 'STILE',
    description: 'Estetica e riferimenti visivi',
    color: '#22c55e',
    promptPart: 'cinematic photography, Wes Anderson color palette, symmetrical',
  },
  {
    label: 'FORMATO',
    description: 'Aspect ratio e composizione',
    color: '#f59e0b',
    promptPart: '4:3, medium shot, rule of thirds',
  },
];

/* ------------------------------------------------------------------ */
/*  Data: prompt comparisons                                            */
/* ------------------------------------------------------------------ */

interface PromptPair {
  id: string;
  title: string;
  insight: string;
  poor: { label: string; prompt: string; image: string };
  rich: { label: string; prompt: string; image: string };
}

const promptPairs: PromptPair[] = [
  {
    id: 'person',
    title: 'Ritratto: da "foto AI" a scatto autentico',
    insight: 'Il prompt strutturato non serve solo a "fare più bello" — serve a controllare lo stile. Qui lo usiamo per rendere l\'immagine più autentica e meno artificiale.',
    poor: {
      label: 'Prompt generico',
      prompt: 'a portrait of a young woman',
      image: '/modulo-h/confronti/prompt-comparison-poor.png',
    },
    rich: {
      label: 'Prompt strutturato',
      prompt: 'Candid selfie of a 25-year-old woman sitting at a busy coffee shop, taken with iPhone 15 front camera, slight grain and soft focus typical of smartphone cameras, wearing a casual oversized vintage band t-shirt, messy hair half up with loose strands, natural skin texture visible, warm overhead cafe lighting creating a cozy amber glow, oat milk latte and a well-worn paperback book on the marble table, other customers slightly blurred in background, authentic unposed moment caught mid-laugh, no retouching, no filters, social media candid aesthetic, realistic and naturally imperfect',
      image: '/modulo-h/confronti/prompt-comparison-rich.png',
    },
  },
  {
    id: 'city',
    title: 'Paesaggio urbano: da stock photo a scena cinematografica',
    insight: 'Aggiungere riferimenti visivi specifici (Blade Runner, anamorphic lens) e dettagli ambientali (vapore, riflessi) trasforma un\'immagine generica in una scena con atmosfera.',
    poor: {
      label: 'Prompt generico',
      prompt: 'a city at night',
      image: '/modulo-h/confronti/prompt-simple.png',
    },
    rich: {
      label: 'Prompt strutturato',
      prompt: 'A rain-soaked Tokyo back alley at 2am, neon signs in Japanese kanji reflecting in vivid pink and electric blue on wet cobblestones, a lone figure with a translucent red umbrella walking away into the fog, steam rising from a tiny ramen stand with paper lanterns, tangled electric cables overhead, cyberpunk atmosphere inspired by Blade Runner, anamorphic lens with subtle lens flare, teal and orange color grade, cinematic widescreen format',
      image: '/modulo-h/confronti/prompt-complex.png',
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function PromptSection() {
  const [hoveredElement, setHoveredElement] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      {/* H.3.1 — Formula */}
      <AnimatedSection>
        <div className="glass-card p-6 md:p-8">
          <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            La formula: soggetto + azione + ambiente + luce + stile + formato
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            Sui <strong style={{ color: 'var(--text-primary)' }}>generatori dedicati</strong> (Leonardo, Midjourney, Ideogram)
            i prompt funzionano meglio in <strong style={{ color: 'var(--text-primary)' }}>inglese</strong>, perché
            il prompt va direttamente al modello che è addestrato su dati in inglese.
            Su <strong style={{ color: 'var(--text-primary)' }}>ChatGPT e Gemini</strong> anche l&apos;italiano va benissimo:
            il chatbot traduce internamente prima di generare. Per i termini tecnici (inquadrature, luci, stili),
            usate sempre l&apos;inglese &mdash; il modello li ha imparati così.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Left: the 6 elements */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {elements.map((el, idx) => (
                <div
                  key={el.label}
                  className="flex items-start gap-3 rounded-lg transition-all duration-200 cursor-pointer"
                  style={{
                    padding: '0.6rem 0.75rem',
                    background: hoveredElement === idx ? `${el.color}08` : 'transparent',
                    border: hoveredElement === idx ? `1px solid ${el.color}30` : '1px solid transparent',
                  }}
                  onMouseEnter={() => setHoveredElement(idx)}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <span
                    className="flex items-center justify-center font-bold text-white shrink-0"
                    style={{ width: '1.75rem', height: '1.75rem', borderRadius: '0.375rem', fontSize: '0.8rem', background: el.color, marginTop: '0.125rem' }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-bold uppercase tracking-wider" style={{ color: el.color, fontSize: '0.85rem' }}>
                      {el.label}
                    </p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{el.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: the full prompt with highlights + result image */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <p className="font-semibold uppercase tracking-wider" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                Prompt completo con i 6 elementi
              </p>
              <div className="font-mono leading-relaxed" style={{
                padding: '1.25rem',
                borderRadius: '0.75rem',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                fontSize: '1rem',
              }}>
                {elements.map((el, idx) => (
                  <span key={el.label}>
                    <span
                      className="transition-all duration-200 rounded px-0.5"
                      style={{
                        color: hoveredElement === idx ? '#fff' : el.color,
                        background: hoveredElement === idx ? el.color : `${el.color}10`,
                        fontWeight: hoveredElement === idx ? 600 : 400,
                      }}
                    >
                      {el.promptPart}
                    </span>
                    {idx < elements.length - 1 ? ', ' : '.'}
                  </span>
                ))}
              </div>

              {/* Result image */}
              <div style={{ marginTop: '0.75rem' }}>
                <p className="font-semibold uppercase tracking-wider" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Risultato generato
                </p>
                <img
                  src="/modulo-h/confronti/formula-result-robot.png"
                  alt="Robot pittore generato dal prompt della formula"
                  className="w-full rounded-xl object-cover"
                  style={{ aspectRatio: '4/3', border: '2px solid var(--border-subtle)' }}
                  loading="lazy"
                />
              </div>

              <p className="italic" style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                Passa il mouse sugli elementi a sinistra per evidenziare la parte corrispondente.
              </p>
            </div>
          </div>

          {/* Tip */}
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem',
            borderRadius: '0.75rem',
            background: 'rgba(34,197,94,0.06)',
            border: '1px solid rgba(34,197,94,0.15)',
          }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              <strong style={{ color: 'var(--color-success)' }}>Non serve usarli tutti.</strong>{' '}
              Iniziate con soggetto + ambiente + stile. Aggiungete gli altri solo se il risultato
              non vi soddisfa. L&apos;iterazione è parte del processo.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* H.3.2 — Prompt generico vs strutturato (confronto visivo) */}
      <div>
        <AnimatedSection className="mb-5">
          <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Prompt generico vs. prompt strutturato
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            Le stesse idee, risultati completamente diversi. Guardate la differenza.
          </p>
        </AnimatedSection>

        <StaggerContainer className="space-y-6" staggerDelay={0.1}>
          {promptPairs.map((pair) => (
            <StaggerItem key={pair.id}>
              <div className="glass-card p-6 md:p-8">
                <h4 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {pair.title}
                </h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {pair.insight}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  {/* Poor */}
                  <div>
                    <div className="rounded-xl overflow-hidden mb-3 relative" style={{ border: '2px solid var(--color-error)' }}>
                      <span className="absolute top-3 left-3 z-10 font-bold uppercase tracking-wider rounded-full" style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', background: 'var(--color-error)', color: '#fff' }}>
                        {pair.poor.label}
                      </span>
                      <img src={pair.poor.image} alt={pair.poor.prompt} className="w-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" />
                    </div>
                    <div className="prompt-bad rounded-xl" style={{ padding: '0.75rem' }}>
                      <p className="font-mono" style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>&ldquo;{pair.poor.prompt}&rdquo;</p>
                    </div>
                  </div>

                  {/* Rich */}
                  <div>
                    <div className="rounded-xl overflow-hidden mb-3 relative" style={{ border: '2px solid var(--color-success)' }}>
                      <span className="absolute top-3 left-3 z-10 font-bold uppercase tracking-wider rounded-full" style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', background: 'var(--color-success)', color: '#fff' }}>
                        {pair.rich.label}
                      </span>
                      <img src={pair.rich.image} alt={pair.rich.prompt.slice(0, 60)} className="w-full object-cover" style={{ aspectRatio: '4/3' }} loading="lazy" />
                    </div>
                    <div className="prompt-good rounded-xl" style={{ padding: '0.75rem' }}>
                      <p className="font-mono leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>&ldquo;{pair.rich.prompt}&rdquo;</p>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* H.3.3 — Prompt avanzati */}
      <AnimatedSection>
        <div className="glass-card p-6 md:p-8">
          <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Prompt avanzati: cosa funziona davvero
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
            Circolano online molte &ldquo;tecniche segrete&rdquo; per i prompt. Ecco cosa funziona effettivamente.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
              <p className="font-semibold" style={{ fontSize: '0.95rem', color: 'var(--color-success)', marginBottom: '0.375rem' }}>
                Negative prompts
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Specificare cosa <strong>non</strong> volete: <span className="font-mono" style={{ fontSize: '0.85rem' }}>&ldquo;no text, no watermark, no blur&rdquo;</span>.
                Funziona su Midjourney, Stable Diffusion, Leonardo. Non su DALL-E 3.
              </p>
            </div>

            <div className="p-4 rounded-xl" style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)' }}>
              <p className="font-semibold" style={{ fontSize: '0.95rem', color: '#06b6d4', marginBottom: '0.375rem' }}>
                Parametri tecnici
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Aspect ratio (<span className="font-mono" style={{ fontSize: '0.85rem' }}>--ar 16:9</span>),
                qualit&agrave; (<span className="font-mono" style={{ fontSize: '0.85rem' }}>--q 2</span>),
                stile (<span className="font-mono" style={{ fontSize: '0.85rem' }}>--style raw</span>).
                Ogni piattaforma ha la propria sintassi &mdash; consultate la documentazione.
              </p>
            </div>
          </div>

          {/* Warning about magic strings */}
          <div className="warning-card">
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--accent-primary)' }}>Il mito delle &ldquo;stringhe magiche&rdquo;.</strong>{' '}
              Circolano prompt lunghissimi pieni di termini tecnici: &ldquo;masterpiece, best quality, highly detailed, 8k uhd&rdquo;.
              La realt&agrave;: molti termini vengono ignorati dai modelli, funzionavano su versioni specifiche di Stable Diffusion
              e possono essere irrilevanti su altri modelli. <strong style={{ color: 'var(--text-primary)' }}>Un prompt chiaro e semplice
              spesso funziona meglio.</strong>
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* H.3.5 — Iterare e raffinare */}
      <AnimatedSection>
        <div className="p-4 rounded-xl max-w-3xl mx-auto" style={{
          background: 'rgba(249,115,22,0.06)',
          border: '1px solid rgba(249,115,22,0.15)',
        }}>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--accent-primary)' }}>L&apos;iterazione è normale.</strong>{' '}
            Nessuno ottiene l&apos;immagine perfetta al primo colpo. Il processo reale è:
            primo prompt &rarr; risultato approssimativo &rarr; &ldquo;rendi lo sfondo più sfocato&rdquo; &rarr;
            &ldquo;aggiungi più luce sul viso&rdquo; &rarr; versione finale. Provate, correggete, riprovate.
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
