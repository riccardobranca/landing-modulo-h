'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface VideoTool {
  name: string;
  description: string;
  access: string;
  accessColor: string;
  bestFor: string;
  badge?: string;
}

const videoTools: VideoTool[] = [
  {
    name: 'Runway Gen-4.5',
    description: 'Generazione video di alta qualita con controllo avanzato su stile e movimento.',
    access: 'Freemium (125 crediti)',
    accessColor: 'var(--color-success)',
    bestFor: 'Produzione professionale, motion design',
  },
  {
    name: 'Kling 3.0',
    description: 'Modello cinese con risultati sorprendenti. Video fino a 2 minuti con motion brush.',
    access: 'Freemium (66 crediti/giorno)',
    accessColor: 'var(--color-success)',
    bestFor: 'Video lunghi, scene complesse',
    badge: 'NEW',
  },
  {
    name: 'Pika 2.2',
    description: 'Interfaccia semplice e risultati divertenti. Effetti speciali integrati.',
    access: 'Freemium (150 crediti)',
    accessColor: 'var(--color-success)',
    bestFor: 'Principianti, contenuti social',
  },
  {
    name: 'Luma Ray2',
    description: 'Movimenti camera realistici e fisica naturale degli oggetti.',
    access: 'Freemium (30 video/mese)',
    accessColor: 'var(--color-success)',
    bestFor: 'Realismo fisico, scene naturali',
  },
  {
    name: 'Hailuo / MiniMax',
    description: 'Buona qualita con generazione rapida. API disponibile per sviluppatori.',
    access: 'Freemium',
    accessColor: 'var(--color-success)',
    bestFor: 'Prototipazione rapida',
  },
  {
    name: 'Higgsfield DoP',
    description: 'Specializzato in movimenti camera cinematografici con preset professionali.',
    access: 'A pagamento',
    accessColor: 'var(--color-warning)',
    bestFor: 'Movimenti camera, look cinematografico',
  },
];

interface VeoAvailability {
  platform: string;
  access: string;
  cost: string;
}

const veoAvailability: VeoAvailability[] = [
  { platform: 'Gemini (Pro/Ultra)', access: 'Abbonamento', cost: 'Incluso nel piano' },
  { platform: 'Google Flow', access: 'Invito/Waitlist', cost: 'Gratuito in beta' },
  { platform: 'Canva', access: 'Canva Pro', cost: 'Incluso nel piano' },
  { platform: 'Krea', access: 'Crediti', cost: 'Pay-per-use' },
  { platform: 'Google AI Studio', access: 'API', cost: 'Pay-per-use' },
];

interface CameraMovement {
  name: string;
  description: string;
  whenToUse: string;
}

const cameraMovements: CameraMovement[] = [
  {
    name: 'Pan',
    description: 'Rotazione orizzontale della camera su asse fisso (sinistra/destra).',
    whenToUse: 'Rivelare un ambiente ampio, seguire un soggetto in movimento orizzontale.',
  },
  {
    name: 'Tilt',
    description: 'Rotazione verticale della camera su asse fisso (alto/basso).',
    whenToUse: 'Rivelare l\'altezza di un edificio, passare dal dettaglio al contesto.',
  },
  {
    name: 'Zoom',
    description: 'Avvicinamento o allontanamento ottico senza muovere la camera.',
    whenToUse: 'Focalizzare l\'attenzione su un dettaglio, creare tensione.',
  },
  {
    name: 'Dolly',
    description: 'Movimento fisico della camera avanti o indietro.',
    whenToUse: 'Entrare in una scena, creare profondita e immersione.',
  },
  {
    name: 'Tracking',
    description: 'La camera si muove lateralmente seguendo il soggetto.',
    whenToUse: 'Seguire un personaggio che cammina, scene dinamiche.',
  },
  {
    name: 'Drone',
    description: 'Ripresa aerea con movimento libero nello spazio tridimensionale.',
    whenToUse: 'Viste panoramiche, transizioni tra ambienti, aperture epiche.',
  },
  {
    name: 'Static',
    description: 'Camera completamente ferma, come un treppiede.',
    whenToUse: 'Dialoghi, interviste, scene contemplative.',
  },
];

const motionPresets = ['Pan Left', 'Tilt Up', 'Zoom In', 'Dolly In', 'Drone'];

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */

function TextToVideoIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M7 8h4" />
      <path d="M7 12h6" />
      <path d="M7 16h2" />
      <polygon points="15,10 19,13 15,16" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ImageToVideoIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <circle cx="8" cy="10" r="2" />
      <path d="M2 16l5-5 3 3 4-4 8 8" />
      <polygon points="16,8 20,11 16,14" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5,3 19,12 5,21" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function VideoSection() {
  return (
    <AnimatedSection>
      <div className="space-y-12">
        {/* Section heading */}
        <div className="text-center space-y-3">
          <h2
            className="heading-subsection"
            style={{ color: 'var(--text-primary)' }}
          >
            Video AI: dal testo al movimento
          </h2>
          <p
            className="body-large"
            style={{
              color: 'var(--text-secondary)',
              maxWidth: '44rem',
              margin: '0 auto',
            }}
          >
            Generare video con l&apos;AI e oggi accessibile a tutti. Due approcci
            principali, decine di strumenti, infiniti movimenti camera.
          </p>
        </div>

        {/* -------------------------------------------------------- */}
        {/*  1. Text-to-Video vs Image-to-Video                       */}
        {/* -------------------------------------------------------- */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Text-to-Video */}
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span style={{ color: 'var(--accent-primary)' }}>
                  <TextToVideoIcon />
                </span>
                <h3
                  className="font-semibold text-lg"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Text-to-Video
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Descrivi la scena con un prompt testuale e il modello genera il
                video da zero. Massima liberta creativa, ma meno controllo sul
                risultato esatto.
              </p>
              <div
                className="code-block text-xs"
                style={{ padding: '0.75rem 1rem' }}
              >
                &quot;A golden retriever running on a beach at sunset, slow motion,
                cinematic&quot;
              </div>
            </div>

            {/* Image-to-Video */}
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span style={{ color: 'var(--accent-primary)' }}>
                  <ImageToVideoIcon />
                </span>
                <h3
                  className="font-semibold text-lg"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Image-to-Video
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Parti da un&apos;immagine (generata o reale) e il modello la anima.
                Piu controllo sul risultato visivo perche il primo frame e gia
                definito.
              </p>
              <div
                className="code-block text-xs"
                style={{ padding: '0.75rem 1rem' }}
              >
                Immagine di partenza + &quot;gentle camera pan left, soft wind
                blowing hair&quot;
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* -------------------------------------------------------- */}
        {/*  2. Tool grid                                              */}
        {/* -------------------------------------------------------- */}
        <AnimatedSection delay={0.15}>
          <h3
            className="heading-subsection text-center mb-6"
            style={{ color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)' }}
          >
            Strumenti principali
          </h3>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoTools.map((tool) => (
              <StaggerItem key={tool.name}>
                <div className="glass-card p-5 h-full flex flex-col gap-3">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <h4
                      className="font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {tool.name}
                    </h4>
                    {tool.badge && (
                      <span
                        className="shrink-0 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide"
                        style={{
                          background: 'var(--accent-primary)',
                          color: '#fff',
                        }}
                      >
                        {tool.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {tool.description}
                  </p>

                  {/* Access badge */}
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: tool.accessColor }}
                    />
                    <span
                      className="text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {tool.access}
                    </span>
                  </div>

                  {/* Best for */}
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Ideale per:{' '}
                    </span>
                    {tool.bestFor}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </AnimatedSection>

        {/* -------------------------------------------------------- */}
        {/*  3. Sora + Veo box                                         */}
        {/* -------------------------------------------------------- */}
        <AnimatedSection delay={0.2}>
          <div className="max-w-4xl mx-auto space-y-6">
            <h3
              className="heading-subsection text-center"
              style={{ color: 'var(--text-primary)', fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)' }}
            >
              Accesso variabile
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sora */}
              <div
                className="glass-card p-5 space-y-3"
                style={{
                  borderColor: 'rgba(239, 68, 68, 0.3)',
                  background: 'rgba(239, 68, 68, 0.03)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span style={{ color: 'var(--color-error)' }}>
                    <AlertIcon />
                  </span>
                  <h4
                    className="font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Sora (OpenAI)
                  </h4>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Il modello video di OpenAI ha accesso limitato in Europa a
                  causa del regolamento AI Act. Al momento non e utilizzabile
                  direttamente dall&apos;Italia.
                </p>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: 'rgba(239, 68, 68, 0.1)',
                    color: 'var(--color-error)',
                    border: '1px solid rgba(239, 68, 68, 0.25)',
                  }}
                >
                  Limitato in EU
                </span>
              </div>

              {/* Veo 3 */}
              <div
                className="glass-card p-5 space-y-3"
                style={{
                  borderColor: 'rgba(34, 197, 94, 0.3)',
                  background: 'rgba(34, 197, 94, 0.03)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span style={{ color: 'var(--color-success)' }}>
                    <PlayIcon />
                  </span>
                  <h4
                    className="font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Veo 3 (Google)
                  </h4>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Il modello video di Google e accessibile in Europa attraverso
                  diverse piattaforme. Qualita cinematografica con generazione
                  audio integrata.
                </p>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: 'rgba(34, 197, 94, 0.1)',
                    color: 'var(--color-success)',
                    border: '1px solid rgba(34, 197, 94, 0.25)',
                  }}
                >
                  Disponibile
                </span>
              </div>
            </div>

            {/* Veo availability table */}
            <div className="glass-card overflow-hidden">
              <div className="p-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <h4
                  className="font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Dove trovare Veo 3
                </h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: 'var(--bg-elevated)' }}>
                      <th
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Piattaforma
                      </th>
                      <th
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Tipo di accesso
                      </th>
                      <th
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Costo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {veoAvailability.map((row, i) => (
                      <tr
                        key={row.platform}
                        style={{
                          borderTop: '1px solid var(--border-subtle)',
                          background:
                            i % 2 === 1 ? 'var(--bg-elevated)' : 'transparent',
                        }}
                      >
                        <td
                          className="px-4 py-3 font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {row.platform}
                        </td>
                        <td
                          className="px-4 py-3"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {row.access}
                        </td>
                        <td
                          className="px-4 py-3"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {row.cost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* -------------------------------------------------------- */}
        {/*  4. Camera movements glossary                              */}
        {/* -------------------------------------------------------- */}
        <AnimatedSection delay={0.25}>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 mb-1">
                <span style={{ color: 'var(--accent-primary)' }}>
                  <CameraIcon />
                </span>
                <h3
                  className="heading-subsection"
                  style={{
                    color: 'var(--text-primary)',
                    fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
                  }}
                >
                  Glossario movimenti camera
                </h3>
              </div>
              <p
                className="text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                Usa questi termini nei prompt per controllare il movimento nei
                video generati.
              </p>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: 'var(--bg-elevated)' }}>
                      <th
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: 'var(--text-secondary)', minWidth: '100px' }}
                      >
                        Movimento
                      </th>
                      <th
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Descrizione
                      </th>
                      <th
                        className="text-left px-4 py-3 font-semibold"
                        style={{ color: 'var(--text-secondary)', minWidth: '200px' }}
                      >
                        Quando usarlo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cameraMovements.map((cm, i) => (
                      <tr
                        key={cm.name}
                        style={{
                          borderTop: '1px solid var(--border-subtle)',
                          background:
                            i % 2 === 1 ? 'var(--bg-elevated)' : 'transparent',
                        }}
                      >
                        <td className="px-4 py-3">
                          <span
                            className="font-mono font-semibold"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            {cm.name}
                          </span>
                        </td>
                        <td
                          className="px-4 py-3"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {cm.description}
                        </td>
                        <td
                          className="px-4 py-3"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {cm.whenToUse}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* -------------------------------------------------------- */}
        {/*  5. Video examples placeholder                             */}
        {/* -------------------------------------------------------- */}
        <AnimatedSection delay={0.3}>
          <div className="max-w-4xl mx-auto space-y-6">
            <h3
              className="heading-subsection text-center"
              style={{
                color: 'var(--text-primary)',
                fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
              }}
            >
              Esempio: da immagine a video con movimenti camera
            </h3>

            <div className="glass-card overflow-hidden">
              {/* Source image */}
              <div
                className="relative"
                style={{ background: 'var(--bg-elevated)' }}
              >
                <img
                  src="/modulo-h/video/video-base-landscape.png"
                  alt="Immagine paesaggio di partenza per la generazione video"
                  className="w-full h-auto max-h-80 object-cover"
                  loading="lazy"
                />
                <span
                  className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg text-xs font-semibold"
                  style={{
                    background: 'rgba(0,0,0,0.7)',
                    color: '#fff',
                  }}
                >
                  Immagine di partenza
                </span>
              </div>

              <div className="p-6 space-y-5">
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Da questa immagine, con i motion preset di Higgsfield DoP, si
                  generano video con diversi movimenti camera. Ogni preset
                  applica una traiettoria diversa mantenendo lo stesso punto di
                  partenza.
                </p>

                {/* Placeholder cards */}
                <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {motionPresets.map((preset) => (
                    <StaggerItem key={preset}>
                      <div
                        className="rounded-xl overflow-hidden"
                        style={{
                          background: 'var(--bg-elevated)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {/* Placeholder visual */}
                        <div
                          className="aspect-video flex items-center justify-center relative"
                          style={{ background: 'var(--bg-elevated)' }}
                        >
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{
                              background: 'var(--bg-surface)',
                              border: '2px solid var(--border-default)',
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              <polygon points="5,3 19,12 5,21" />
                            </svg>
                          </div>
                          <span
                            className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide"
                            style={{
                              background: 'rgba(249, 115, 22, 0.15)',
                              color: 'var(--accent-primary)',
                            }}
                          >
                            Video
                          </span>
                        </div>

                        {/* Label */}
                        <div
                          className="px-3 py-2 text-center"
                          style={{
                            borderTop: '1px solid var(--border-subtle)',
                          }}
                        >
                          <span
                            className="text-xs font-semibold"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {preset}
                          </span>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                <p
                  className="text-xs text-center italic"
                  style={{ color: 'var(--text-muted)' }}
                >
                  I video di esempio saranno disponibili a breve. Le card sopra
                  verranno sostituite con i video generati.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </AnimatedSection>
  );
}
