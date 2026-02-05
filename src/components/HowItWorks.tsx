'use client';

import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  H.1.2 — Diffusion steps data                                       */
/* ------------------------------------------------------------------ */

const diffusionSteps = [
  {
    step: 1,
    label: 'Rumore puro',
    desc: 'Si parte da pixel completamente casuali — come la "neve" di una TV senza segnale.',
    color: '#737373',
  },
  {
    step: 2,
    label: 'Forme vaghe',
    desc: 'Emergono le prime sagome: masse di colore, contorni approssimati. Il modello "intuisce" dove andare.',
    color: '#a3a3a3',
  },
  {
    step: 3,
    label: 'Struttura riconoscibile',
    desc: 'Si definiscono volto, cappello, sfondo. La composizione prende forma ma i dettagli sono ancora grezzi.',
    color: '#f97316',
  },
  {
    step: 4,
    label: 'Immagine finale',
    desc: 'Texture, luci, ombre e dettagli fini si consolidano. Il rumore residuo viene rimosso completamente.',
    color: '#22c55e',
  },
];

/* ------------------------------------------------------------------ */
/*  H.1.3 — Perché certe cose funzionano meglio                        */
/* ------------------------------------------------------------------ */

const quirks = [
  {
    icon: '+',
    title: 'Più dettagli nel prompt = risultato più preciso',
    desc: 'Ad ogni passaggio di pulizia del rumore, il modello usa il prompt per decidere cosa tenere e cosa scartare. Un prompt vago ("un gatto") dà poche istruzioni; un prompt dettagliato ("un gatto persiano arancione, luce calda, sfondo sfocato") guida ogni passaggio con precisione.',
    color: 'var(--color-success)',
  },
  {
    icon: '\u2713',
    title: 'Gli stili artistici funzionano bene',
    desc: 'I dati di addestramento contengono migliaia di opere etichettate per stile: "acquerello", "fotorealistico", "3D render". Il modello ha imparato pattern visivi coerenti per ognuno, quindi sa riprodurli in modo affidabile quando li chiedete nel prompt.',
    color: 'var(--color-success)',
  },
  {
    icon: '\u270B',
    title: 'Mani e dita: storicamente difficili',
    desc: 'Le mani sono l\'oggetto più variabile nelle foto: angolazioni, sovrapposizioni, pose infinite. Il modello non ha un "modello anatomico" — riconosce pattern, e per le mani i pattern sono troppo diversi tra loro. I modelli 2025+ hanno migliorato grazie a training specifico.',
    color: 'var(--color-warning)',
  },
  {
    icon: 'T',
    title: 'Testo nelle immagini',
    desc: 'Ogni lettera richiede precisione pixel-per-pixel, ma la diffusione lavora sull\'immagine intera ad ogni passaggio — e piccoli errori su singoli pixel si accumulano. Per questo il testo veniva spesso storpiato. GPT-4o ha risolto combinando la comprensione linguistica con la generazione visiva.',
    color: 'var(--color-warning)',
  },
];

/* ------------------------------------------------------------------ */
/*  H.1.4 — Modelli principali tabella                                  */
/* ------------------------------------------------------------------ */

const modelTable = [
  { model: 'GPT-4o Image', maker: 'OpenAI', where: 'ChatGPT (nativo)' },
  { model: 'DALL-E 3', maker: 'OpenAI', where: 'Microsoft Designer, Copilot' },
  { model: 'Midjourney v7', maker: 'Midjourney', where: 'midjourney.com' },
  { model: 'Imagen 3', maker: 'Google', where: 'Gemini' },
  { model: 'FLUX 2 Pro', maker: 'Black Forest Labs', where: 'Leonardo, Higgsfield, Krea, Freepik' },
  { model: 'Seedream 4.5', maker: 'ByteDance', where: 'Higgsfield, Replicate' },
  { model: 'Stable Diffusion', maker: 'Stability AI', where: 'Leonardo, SeaArt, molti tool' },
  { model: 'Ideogram 3.0', maker: 'Ideogram', where: 'ideogram.ai, Krea, Freepik' },
];

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function HowItWorks() {
  return (
    <div className="space-y-16">
      {/* H.1.1 — Cosa fa davvero un generatore di immagini */}
      <AnimatedSection>
        <div className="glass-card p-8 md:p-10">
          <h3 className="heading-subsection mb-4">H.1.1 — Cosa fa davvero un generatore di immagini</h3>
          <div className="space-y-4 text-[var(--text-secondary)]">
            <p>
              Quando scrivete &ldquo;un gatto arancione seduto su una pila di libri&rdquo; in un generatore AI,
              l&apos;immagine che ottenete <strong style={{ color: 'var(--text-primary)' }}>non viene cercata da nessuna parte</strong>.
              Non è una foto ritoccata, non è un collage, non è presa da un archivio.
              Viene <strong style={{ color: 'var(--text-primary)' }}>creata da zero</strong> in quel momento.
            </p>
            <p>
              Come è possibile? Il modello è stato addestrato su milioni di coppie immagine + descrizione.
              Da questo addestramento ha estratto <strong style={{ color: 'var(--text-primary)' }}>pattern statistici</strong>:
              sa che aspetto ha un gatto, come si comporta la luce su un pelo arancione, come sono fatti i libri impilati,
              come si compone un&apos;immagine credibile. Quando gli date un prompt, combina questi pattern per
              generare qualcosa di nuovo che corrisponde alla vostra descrizione.
            </p>
            <p>
              Questo ha tre conseguenze pratiche importanti:
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-5">
            <div className="p-4 rounded-xl" style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}>
              <p className="font-semibold text-sm mb-1" style={{ color: '#8b5cf6' }}>Può combinare concetti nuovi</p>
              <p className="text-sm text-[var(--text-muted)]">
                &ldquo;Astronauta a cavallo sulla luna&rdquo; non esiste in nessuna foto reale, ma l&apos;AI sa cos&apos;è
                un astronauta e cos&apos;è un cavallo &mdash; e li combina.
              </p>
            </div>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(249,115,22,0.06)', border: '1px solid rgba(249,115,22,0.15)' }}>
              <p className="font-semibold text-sm mb-1" style={{ color: '#f97316' }}>Dipende dal training</p>
              <p className="text-sm text-[var(--text-muted)]">
                Se un concetto era raro nei dati di addestramento (es. un oggetto molto di nicchia),
                il modello lo rappresenterà peggio.
              </p>
            </div>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
              <p className="font-semibold text-sm mb-1" style={{ color: '#22c55e' }}>Ogni generazione è unica</p>
              <p className="text-sm text-[var(--text-muted)]">
                Lo stesso prompt produce immagini diverse ogni volta &mdash; come chiedere
                a due artisti diversi di dipingere la stessa scena.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* H.1.2 — Diffusion: dal rumore all'immagine */}
      <div>
        <AnimatedSection className="mb-8">
          <h3 className="heading-subsection mb-3">H.1.2 — Diffusion: dal rumore all&apos;immagine</h3>
          <p className="text-[var(--text-muted)] mb-4 italic">
            Questa sezione è opzionale &mdash; non serve capirla per usare gli strumenti.
            Ma aiuta a capire perché certi prompt funzionano meglio di altri.
          </p>
          <p className="text-[var(--text-secondary)]">
            I generatori di immagini usano una tecnica chiamata <strong style={{ color: 'var(--text-primary)' }}>diffusion</strong> (diffusione).
            Il concetto è sorprendentemente semplice: si parte dal caos totale e, passo dopo passo,
            si &ldquo;pulisce&rdquo; il rumore fino a ottenere un&apos;immagine coerente col prompt.
          </p>
        </AnimatedSection>

        {/* Diffusion process visual */}
        <AnimatedSection delay={0.1}>
          <div className="glass-card p-6 md:p-8">
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">
              Il processo di diffusione, passo dopo passo
            </p>
            <p className="text-xs text-[var(--text-muted)] mb-5">
              Da sinistra a destra: il modello parte dal rumore e, passaggio dopo passaggio, costruisce l&apos;immagine.
            </p>

            {/* Image + steps side by side on desktop, stacked on mobile */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              {/* Full-width diffusion image */}
              <div>
                <img
                  src="/modulo-h/diffusion/denoise.jpg"
                  alt="Processo di diffusione: dal rumore puro all'immagine finale in 4 passaggi"
                  className="w-full rounded-xl"
                  style={{ border: '2px solid var(--border-subtle)' }}
                  loading="lazy"
                />
                {/* Arrow showing direction */}
                <div className="flex items-center justify-between gap-2 mt-2 px-1">
                  <span className="text-xs font-semibold" style={{ color: '#737373' }}>Rumore puro</span>
                  <div className="flex-1 h-1 rounded-full mx-2" style={{
                    background: 'linear-gradient(to right, #737373, #a3a3a3, #f97316, #22c55e)'
                  }} />
                  <span className="text-xs font-semibold" style={{ color: '#22c55e' }}>Immagine finale</span>
                </div>
              </div>

              {/* Steps description */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
                {diffusionSteps.map((s) => (
                  <div key={s.step} className="p-3 rounded-lg" style={{
                    background: `${s.color}0a`,
                    border: `1px solid ${s.color}20`,
                  }}>
                    <p className="text-xs font-bold mb-1" style={{ color: s.color }}>
                      {s.step}. {s.label}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="quote-block text-sm mt-5">
              <strong>L&apos;analogia dello scultore:</strong> L&apos;AI parte da un blocco di marmo grezzo
              (il rumore) e toglie materiale poco a poco, in decine di passaggi successivi,
              guidata dalle vostre istruzioni. Ogni passaggio rimuove un po&apos; di caos
              e aggiunge un po&apos; di struttura.
            </div>
          </div>
        </AnimatedSection>

        {/* LLM vs Diffusion comparison */}
        <AnimatedSection delay={0.2} className="mt-6">
          <div className="glass-card p-6 md:p-8">
            <h4 className="font-semibold text-[var(--text-primary)] mb-4 text-lg">
              Perché è diverso dagli LLM che avete già usato
            </h4>
            <p className="text-[var(--text-secondary)] mb-6">
              Nei moduli precedenti avete usato ChatGPT, un <strong>Large Language Model</strong>.
              I generatori di immagini funzionano in modo fondamentalmente diverso &mdash; e
              capire <em>perché</em> aiuta a usarli meglio.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {/* LLM */}
              <div className="p-5 rounded-xl" style={{
                background: 'rgba(99, 102, 241, 0.06)',
                border: '1px solid rgba(99, 102, 241, 0.2)',
              }}>
                <p className="font-semibold mb-3" style={{ color: '#6366f1' }}>
                  LLM (ChatGPT, Claude)
                </p>
                <p className="text-sm text-[var(--text-secondary)] mb-2">
                  Generano testo <strong>una parola alla volta</strong>, da sinistra a destra.
                  Ogni parola viene scelta in base alle precedenti.
                </p>
                <p className="text-sm text-[var(--text-secondary)] mb-3">
                  <strong>Perché?</strong> Il linguaggio è <em>sequenziale</em>: il significato si costruisce
                  parola dopo parola. &ldquo;Il gatto dorme&rdquo; ha senso anche a metà
                  frase &mdash; &ldquo;Il gatto&rdquo; è già un concetto comprensibile.
                </p>
                <div className="text-xs p-3 rounded-lg" style={{ background: 'rgba(99, 102, 241, 0.08)' }}>
                  <span style={{ color: '#6366f1' }}>Il</span>{' '}
                  <span style={{ color: '#6366f1' }}>&rarr; gatto</span>{' '}
                  <span style={{ color: '#6366f1' }}>&rarr; dorme</span>{' '}
                  <span style={{ color: '#6366f1' }}>&rarr; sul</span>{' '}
                  <span style={{ color: '#818cf8' }}>&rarr; divano</span>{' '}
                  <span style={{ color: '#a5b4fc' }}>&rarr; ...</span>
                </div>
              </div>

              {/* Diffusion */}
              <div className="p-5 rounded-xl" style={{
                background: 'rgba(249, 115, 22, 0.06)',
                border: '1px solid rgba(249, 115, 22, 0.2)',
              }}>
                <p className="font-semibold mb-3" style={{ color: 'var(--accent-primary)' }}>
                  Diffusion (FLUX, Midjourney)
                </p>
                <p className="text-sm text-[var(--text-secondary)] mb-2">
                  Generano l&apos;immagine <strong>tutta insieme</strong>,
                  raffinandola progressivamente dal rumore.
                </p>
                <p className="text-sm text-[var(--text-secondary)] mb-3">
                  <strong>Perché?</strong> Un&apos;immagine è <em>spaziale</em>: tutti i pixel devono
                  essere coerenti tra loro contemporaneamente. Non puoi generare un&apos;immagine
                  da sinistra a destra &mdash; la luce, le ombre e la composizione dipendono
                  dalla scena nel suo insieme.
                </p>
                <div className="text-xs p-3 rounded-lg flex items-center gap-2" style={{ background: 'rgba(249, 115, 22, 0.08)' }}>
                  <span className="inline-block w-6 h-6 rounded" style={{ background: '#d4d4d4' }} />
                  <span>&rarr;</span>
                  <span className="inline-block w-6 h-6 rounded" style={{ background: 'linear-gradient(135deg, #d4d4d4, #fdba74)' }} />
                  <span>&rarr;</span>
                  <span className="inline-block w-6 h-6 rounded" style={{ background: 'linear-gradient(135deg, #fdba74, #f97316)' }} />
                  <span>&rarr;</span>
                  <span className="inline-block w-6 h-6 rounded" style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }} />
                </div>
              </div>
            </div>

            <div className="mt-5 p-4 rounded-xl" style={{
              background: 'rgba(249, 115, 22, 0.06)',
              border: '1px solid rgba(249, 115, 22, 0.15)',
            }}>
              <p className="text-sm text-[var(--text-secondary)]">
                <strong style={{ color: 'var(--accent-primary)' }}>In pratica:</strong>{' '}
                Un LLM è bravissimo con la logica e il ragionamento (il significato si costruisce in sequenza),
                mentre un modello di diffusione eccelle nella coerenza visiva globale (composizione, luce, atmosfera).
                Sono approcci complementari &mdash; tanto che GPT-4o li combina entrambi: capisce le istruzioni
                come un LLM e genera l&apos;immagine con la diffusione.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* H.1.3 — Perché certe cose funzionano meglio di altre */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">H.1.3 — Perché certe cose funzionano meglio di altre</h3>
          <p className="text-[var(--text-secondary)]">
            Capire il meccanismo della diffusione spiega alcuni comportamenti che incontrerete
            quando userete questi strumenti:
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 gap-4">
          {quirks.map((q) => (
            <StaggerItem key={q.title}>
              <div className="glass-card p-5 h-full">
                <div className="flex items-start gap-3">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-sm"
                    style={{ background: q.color }}
                  >
                    {q.icon}
                  </span>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] mb-1">{q.title}</p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">{q.desc}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* H.1.4 — Modello vs interfaccia */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">H.1.4 — Modello vs interfaccia</h3>
          <p className="text-[var(--text-secondary)]">
            Quando usate ChatGPT, Canva o Leonardo per generare immagini, sotto il cofano gira
            un <strong style={{ color: 'var(--text-primary)' }}>modello</strong> &mdash; il
            &ldquo;cervello&rdquo; che effettivamente genera l&apos;immagine.
            L&apos;<strong style={{ color: 'var(--text-primary)' }}>interfaccia</strong> è
            semplicemente dove lo usate. Come la differenza tra il motore di un&apos;auto e il cruscotto.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="glass-card p-6 overflow-x-auto">
            <p className="font-semibold text-[var(--text-primary)] mb-4">I principali modelli (febbraio 2026)</p>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border-default)]">
                  <th className="text-left py-3 pr-4 font-semibold text-[var(--text-primary)]">Modello</th>
                  <th className="text-left py-3 pr-4 font-semibold text-[var(--text-primary)]">Chi lo fa</th>
                  <th className="text-left py-3 font-semibold text-[var(--text-primary)]">Dove lo trovate</th>
                </tr>
              </thead>
              <tbody>
                {modelTable.map((row) => (
                  <tr key={row.model} className="border-b border-[var(--border-subtle)]">
                    <td className="py-3 pr-4 font-medium text-[var(--accent-primary)]">{row.model}</td>
                    <td className="py-3 pr-4 text-[var(--text-secondary)]">{row.maker}</td>
                    <td className="py-3 text-[var(--text-muted)]">{row.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-5 p-4 rounded-xl" style={{
              background: 'rgba(249, 115, 22, 0.06)',
              border: '1px solid rgba(249, 115, 22, 0.15)',
            }}>
              <p className="text-sm text-[var(--text-secondary)]">
                <strong style={{ color: 'var(--accent-primary)' }}>Perché conta saperlo:</strong>{' '}
                Lo stesso prompt può dare risultati diversi su piattaforme diverse (modelli diversi).
                Alcune interfacce limitano cosa potete fare (censura, stili, formati).
                E il prezzo spesso dipende dal modello, non dall&apos;interfaccia.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
