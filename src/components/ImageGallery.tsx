'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface GalleryOption {
  src: string;
  label: string;
  promptKeyword: string;
  description: string;
}

interface GalleryCategory {
  id: string;
  title: string;
  explanation: string;
  basePrompt: string;
  color: string;
  options: GalleryOption[];
}

const categories: GalleryCategory[] = [
  {
    id: 'shots',
    title: 'Inquadrature',
    explanation:
      'L\'inquadratura decide cosa mostrare e quanto da vicino. Cambiando una sola keyword nel prompt, lo stesso soggetto viene rappresentato in modo completamente diverso.',
    basePrompt: 'An astronaut in a white spacesuit in a Japanese zen garden with cherry blossoms',
    color: '#8b5cf6',
    options: [
      {
        src: '/modulo-h/gallerie/shot-closeup.png',
        label: 'Extreme close-up',
        promptKeyword: 'extreme close-up',
        description:
          'Cattura dettagli ravvicinati: qui il riflesso del giardino nel visore dorato. Ideale per enfatizzare texture ed emozioni.',
      },
      {
        src: '/modulo-h/gallerie/shot-medium.png',
        label: 'Medium shot',
        promptKeyword: 'medium shot',
        description:
          'Inquadratura dalla vita in su. Mostra il soggetto e parte dell\'ambiente: l\'astronauta che esamina un fiore di ciliegio.',
      },
      {
        src: '/modulo-h/gallerie/shot-wide.png',
        label: 'Wide shot',
        promptKeyword: 'wide shot',
        description:
          'Mostra il soggetto nel suo ambiente completo: il giardino zen, il ponte, le montagne sullo sfondo. Perfetta per contestualizzare.',
      },
      {
        src: '/modulo-h/gallerie/shot-birdeye.png',
        label: "Bird's eye view",
        promptKeyword: "bird's eye view",
        description:
          "Vista dall'alto che rivela i pattern geometrici del giardino zen con l'astronauta al centro. Ottima per composizioni grafiche.",
      },
      {
        src: '/modulo-h/gallerie/shot-lowangle.png',
        label: 'Low angle',
        promptKeyword: 'low angle shot',
        description:
          'Inquadratura dal basso che rende l\'astronauta imponente sotto la volta di ciliegi in fiore. Conferisce potenza e maestosità.',
      },
    ],
  },
  {
    id: 'lighting',
    title: 'Illuminazione',
    explanation:
      'La luce cambia completamente l\'atmosfera. Stesso soggetto, stessa inquadratura: basta cambiare il tipo di illuminazione nel prompt per ottenere un mood totalmente diverso.',
    basePrompt: 'An astronaut in a white spacesuit in a Japanese zen garden with cherry blossoms, medium shot',
    color: '#f97316',
    options: [
      {
        src: '/modulo-h/gallerie/lighting-natural.png',
        label: 'Luce naturale',
        promptKeyword: 'natural lighting',
        description:
          'Luce solare realistica con ombre morbide. Il risultato più neutro e versatile.',
      },
      {
        src: '/modulo-h/gallerie/lighting-goldenhour.png',
        label: 'Golden hour',
        promptKeyword: 'golden hour lighting',
        description:
          'Toni caldi dorati dell\'alba o tramonto. La tuta dell\'astronauta brilla di riflessi arancioni — atmosfera magica.',
      },
      {
        src: '/modulo-h/gallerie/lighting-cinematic.png',
        label: 'Cinematica',
        promptKeyword: 'cinematic lighting',
        description:
          'Contrasti forti tra luci e ombre, raggi volumetrici tra i rami. Drammatica e narrativa, da film.',
      },
      {
        src: '/modulo-h/gallerie/lighting-studio.png',
        label: 'Studio',
        promptKeyword: 'studio lighting',
        description:
          'Illuminazione controllata con key light e rim light. Pulita e professionale, evidenzia i dettagli della tuta.',
      },
      {
        src: '/modulo-h/gallerie/lighting-soft.png',
        label: 'Morbida',
        promptKeyword: 'soft diffused lighting',
        description:
          'Luce diffusa senza ombre nette, cielo coperto. Crea un\'atmosfera onirica e delicata.',
      },
    ],
  },
  {
    id: 'styles',
    title: 'Stili',
    explanation:
      'Lo stile definisce l\'estetica complessiva: dalla fotografia realistica all\'illustrazione. Aggiungere keyword di stile trasforma radicalmente il risultato finale.',
    basePrompt: 'An astronaut in a white spacesuit in a Japanese zen garden with cherry blossoms, medium shot, warm lighting',
    color: '#06b6d4',
    options: [
      {
        src: '/modulo-h/gallerie/style-photorealistic.png',
        label: 'Fotorealistico',
        promptKeyword: 'photorealistic, 8K, DSLR photo',
        description:
          'Sembra una foto scattata con una reflex. Usare quando serve massima credibilità visiva.',
      },
      {
        src: '/modulo-h/gallerie/style-cinematic.png',
        label: 'Cinematico',
        promptKeyword: 'cinematic still, film grain, anamorphic',
        description:
          'Estetica da film con grana pellicola e color grading. Ottimo per storytelling e mood board.',
      },
      {
        src: '/modulo-h/gallerie/style-3drender.png',
        label: '3D Render',
        promptKeyword: '3D render, Pixar style, octane render',
        description:
          'Stile animazione 3D con superfici stilizzate. L\'astronauta diventa un personaggio da film d\'animazione.',
      },
      {
        src: '/modulo-h/gallerie/style-watercolor.png',
        label: 'Acquerello',
        promptKeyword: 'watercolor painting, soft washes',
        description:
          'Stile pittorico con lavature trasparenti. I ciliegi diventano pennellate rosa — perfetto per illustrazioni editoriali.',
      },
      {
        src: '/modulo-h/gallerie/style-flatdesign.png',
        label: 'Flat Design',
        promptKeyword: 'flat design, vector illustration, minimal',
        description:
          'Illustrazione vettoriale con forme geometriche pulite. Ideale per icone, poster e infografiche.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Single category viewer                                             */
/* ------------------------------------------------------------------ */

function CategoryViewer({ category }: { category: GalleryCategory }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = category.options[selectedIdx];

  return (
    <div className="glass-card p-6 md:p-8">
      {/* Title + explanation */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div className="flex items-center gap-3" style={{ marginBottom: '0.5rem' }}>
          <span
            className="flex items-center justify-center"
            style={{ width: '2rem', height: '2rem', borderRadius: '0.5rem', background: `${category.color}15`, color: category.color }}
          >
            {category.id === 'shots' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="2" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            )}
            {category.id === 'lighting' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              </svg>
            )}
            {category.id === 'styles' && (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            )}
          </span>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {category.title}
          </h4>
        </div>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {category.explanation}
        </p>
      </div>

      {/* Buttons + description LEFT, image RIGHT */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Left: buttons + info panel */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Option buttons */}
          <div className="flex flex-wrap gap-2" style={{ marginBottom: '1.25rem' }}>
            {category.options.map((opt, idx) => (
              <button
                key={opt.label}
                onClick={() => setSelectedIdx(idx)}
                className="rounded-xl font-medium transition-all duration-200"
                style={{
                  padding: '0.5rem 1rem',
                  fontSize: '0.9rem',
                  background: selectedIdx === idx ? category.color : 'var(--bg-elevated)',
                  color: selectedIdx === idx ? '#fff' : 'var(--text-secondary)',
                  border: selectedIdx === idx
                    ? `1px solid ${category.color}`
                    : '1px solid var(--border-subtle)',
                  transform: selectedIdx === idx ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <span className="font-mono" style={{
                  marginRight: '0.375rem',
                  fontSize: '0.8rem',
                  opacity: selectedIdx === idx ? 0.8 : 0.5,
                }}>
                  {idx + 1}.
                </span>
                {opt.label}
              </button>
            ))}
          </div>

          {/* Description of selected option */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.25 }}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
              <h5 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {current.label}
              </h5>

              {/* Keyword badge */}
              <div style={{ marginBottom: '0.75rem' }}>
                <span
                  className="inline-block font-mono"
                  style={{
                    fontSize: '0.9rem',
                    padding: '0.375rem 0.75rem',
                    borderRadius: '0.5rem',
                    background: `${category.color}12`,
                    color: category.color,
                    border: `1px solid ${category.color}25`,
                  }}
                >
                  {current.promptKeyword}
                </span>
              </div>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                {current.description}
              </p>

              {/* Simulated prompt line */}
              <div className="font-mono leading-relaxed" style={{
                padding: '0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.85rem',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
              }}>
                <span style={{ color: 'var(--text-muted)' }}>{category.basePrompt}, </span>
                <span style={{ color: category.color, fontWeight: 600 }}>
                  {current.promptKeyword}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: image */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              style={{ width: '100%' }}
            >
              <img
                src={current.src}
                alt={current.label}
                className="w-full rounded-xl object-cover"
                style={{ aspectRatio: '4/3', border: `2px solid ${category.color}30` }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function ImageGallery() {
  return (
    <div className="space-y-8">
      {categories.map((cat, idx) => (
        <AnimatedSection key={cat.id} delay={idx * 0.1}>
          <CategoryViewer category={cat} />
        </AnimatedSection>
      ))}

      {/* Tip */}
      <AnimatedSection delay={0.3}>
        <div className="p-4 rounded-xl max-w-3xl mx-auto" style={{
          background: 'rgba(139,92,246,0.06)',
          border: '1px solid rgba(139,92,246,0.15)',
        }}>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: '#8b5cf6' }}>Combinateli.</strong>{' '}
            Inquadratura + illuminazione + stile si sommano nel prompt. Provate:
            &ldquo;<span className="font-mono" style={{ fontSize: '0.85rem' }}>medium shot, golden hour lighting, cinematic still</span>&rdquo;
            per un risultato che unisce tutti e tre gli aspetti.
          </p>
        </div>
      </AnimatedSection>
    </div>
  );
}
