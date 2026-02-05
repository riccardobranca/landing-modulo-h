'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type AccessTier = 'free' | 'limited' | 'paid';

interface Tool {
  name: string;
  desc: string;
  bestFor: string;
  access: AccessTier;
  paidOnly?: boolean;
}

interface Category {
  id: string;
  title: string;
  subtitle: string;
  explanation: string;
  color: string;
  tools: Tool[];
  note?: string;
}

/* ------------------------------------------------------------------ */
/*  Category data                                                       */
/* ------------------------------------------------------------------ */

const categories: Category[] = [
  {
    id: 'chatbot',
    title: 'Categoria A — Chatbot con generazione integrata',
    subtitle: 'Generare immagini dentro la chat che già usate',
    explanation:
      'Sono gli assistenti AI che già conoscete (ChatGPT, Gemini, Copilot), ma con la capacità aggiunta di generare immagini. Non dovete installare nulla di nuovo: scrivete cosa volete e l\'immagine appare nella conversazione. Il vantaggio è la semplicità; il limite è che avete meno controllo sui parametri tecnici.',
    color: '#8b5cf6',
    tools: [
      { name: 'ChatGPT / GPT-4o', desc: 'Genera immagini direttamente in chat. Ottimo per testo nelle immagini e iterazione rapida.', bestFor: 'Testo nelle immagini, iterazione via chat', access: 'limited' },
      { name: 'Microsoft Copilot', desc: 'Accesso gratuito con DALL-E 3. Nessun account richiesto.', bestFor: 'Uso gratuito, risultati immediati', access: 'free' },
      { name: 'Google Gemini', desc: 'Imagen 3 integrato. Ottima qualità fotografica.', bestFor: 'Realismo fotografico, ecosistema Google', access: 'limited' },
    ],
  },
  {
    id: 'dedicate',
    title: 'Categoria B — Piattaforme dedicate',
    subtitle: 'Strumenti nati specificamente per generare immagini AI',
    explanation:
      'A differenza dei chatbot, queste piattaforme sono state create apposta per la generazione immagini. Offrono più controllo: parametri tecnici, stili, aspect ratio, seed, e spesso risultati di qualità superiore. Il prezzo da pagare è una curva di apprendimento un po\' più alta.',
    color: '#ec4899',
    tools: [
      { name: 'Midjourney v7', desc: 'Il riferimento per qualità artistica. Comunità Discord attiva.', bestFor: 'Qualità artistica, illustrazioni, concept art', access: 'paid', paidOnly: true },
      { name: 'Ideogram 3.0', desc: 'Specializzato nella tipografia: genera testo leggibile e accurato.', bestFor: 'Testo nelle immagini, poster, loghi', access: 'limited' },
    ],
  },
  {
    id: 'multi',
    title: 'Categoria C — Piattaforme multi-modello',
    subtitle: 'Un\'unica interfaccia per accedere a molti modelli diversi',
    explanation:
      'Immaginatele come centri commerciali dell\'AI: sotto un unico tetto trovate FLUX, Stable Diffusion, modelli proprietari e altro. Il vantaggio è poter confrontare risultati di modelli diversi senza dover creare account ovunque. Molte offrono anche editing integrato.',
    color: '#f97316',
    tools: [
      { name: 'Leonardo.ai', desc: 'FLUX, Stable Diffusion e modelli propri. 150 crediti/giorno gratis, editing integrato.', bestFor: 'Uso quotidiano gratuito, sperimentare modelli diversi', access: 'free' },
      { name: 'Krea', desc: '64+ modelli da un\'unica interfaccia, generazione real-time.', bestFor: 'Confrontare modelli, generazione real-time', access: 'limited' },
      { name: 'Higgsfield', desc: 'Soul, FLUX, Seedream, DoP video. Immagini e video.', bestFor: 'Video AI, molti modelli, workflow completo', access: 'limited' },
      { name: 'Freepik AI', desc: 'Suite all-in-one integrata nel catalogo stock Freepik.', bestFor: 'Designer che usano già Freepik', access: 'limited' },
      { name: 'SeaArt', desc: 'Interfaccia semplificata, molti modelli. Ottimo per iniziare.', bestFor: 'Principianti, esplorazione', access: 'limited' },
    ],
  },
  {
    id: 'design',
    title: 'Categoria D — Integrati in tool di design',
    subtitle: 'L\'AI dentro gli strumenti che già usate per il design',
    explanation:
      'Se usate già Canva, Figma o Adobe, non dovete cambiare strumento: l\'AI è integrata direttamente nel vostro workflow esistente. Il vantaggio è la comodità; il limite è che spesso i modelli disponibili sono meno aggiornati rispetto alle piattaforme dedicate.',
    color: '#06b6d4',
    tools: [
      { name: 'Canva Magic Media', desc: 'AI integrata in Canva. Genera immagini e video (Veo 3!) nei progetti.', bestFor: 'Chi usa già Canva, video AI, social media', access: 'limited' },
      { name: 'Adobe Firefly', desc: 'Addestrato solo su contenuti con licenza: uso commerciale sicuro.', bestFor: 'Uso commerciale garantito, integrazione Adobe', access: 'limited' },
      { name: 'Microsoft Designer', desc: 'Completamente gratuito, interfaccia semplicissima.', bestFor: 'Principianti assoluti, zero costi', access: 'free' },
      { name: 'Figma + Weavy', desc: 'Generazione AI nel workflow Figma (weavy.ai).', bestFor: 'UI/UX designer, prototipi rapidi', access: 'limited' },
    ],
  },
  {
    id: 'opensource',
    title: 'Categoria E — Open source (cenni)',
    subtitle: 'Modelli scaricabili e personalizzabili',
    explanation:
      'Questi modelli potete scaricarli e farli girare sul vostro computer (con una buona GPU) o su servizi cloud. Danno il massimo controllo ma richiedono competenze tecniche. Li menzioniamo per completezza, ma per questo corso non sono necessari.',
    color: '#22c55e',
    tools: [
      { name: 'Stable Diffusion', desc: 'Controllo totale: LoRA, ControlNet, ComfyUI.', bestFor: 'Personalizzazione, utenti tecnici', access: 'free' },
      { name: 'FLUX (open)', desc: 'Alta qualità, ampia adozione. Disponibile anche via piattaforme.', bestFor: 'Qualità elevata senza vincoli', access: 'free' },
    ],
    note: 'Richiedono competenze tecniche (Python, terminale) e una GPU dedicata. Per la maggior parte degli utenti consigliamo le piattaforme con interfaccia grafica.',
  },
  {
    id: 'api',
    title: 'Categoria F — API e aggregatori',
    subtitle: 'Per sviluppatori: accesso diretto ai modelli via codice',
    explanation:
      'Le API permettono di integrare la generazione AI nelle proprie applicazioni. Utili per automazione, produzione in massa, o integrazione in workflow personalizzati. Funzionano con un sistema pay-per-use e richiedono competenze di programmazione.',
    color: '#f59e0b',
    tools: [
      { name: 'fal.ai', desc: '600+ modelli, la più veloce. Da $0.01 per generazione.', bestFor: 'Sviluppatori, automazione, costi bassi', access: 'limited' },
      { name: 'Replicate', desc: '500+ modelli, community open source.', bestFor: 'Deploy modelli custom, community', access: 'limited' },
      { name: 'OpenRouter', desc: 'API unificata per centinaia di modelli LLM e immagine.', bestFor: 'Un\'unica API per tutto', access: 'limited' },
    ],
    note: 'Richiedono conoscenze di programmazione. Non servono per questo corso, ma è utile sapere che esistono.',
  },
];

/* ------------------------------------------------------------------ */
/*  Decision tree data                                                  */
/* ------------------------------------------------------------------ */

interface TreeNode {
  id: string;
  question: string;
  options: {
    label: string;
    nextId?: string;       // go to another question
    result?: {             // leaf: final recommendation
      tools: string[];
      free: boolean;
      note: string;
    };
  }[];
}

const decisionTree: TreeNode[] = [
  {
    id: 'start',
    question: 'Qual è il vostro obiettivo?',
    options: [
      { label: 'Creare un\'immagine da una descrizione', nextId: 'img-type' },
      { label: 'Design per social media o presentazioni', nextId: 'design-budget' },
      { label: 'Integrare l\'AI nelle mie app (sviluppatore)', result: { tools: ['fal.ai', 'Replicate', 'OpenRouter'], free: false, note: 'Pay-per-use via API. fal.ai è il più veloce ed economico.' } },
    ],
  },
  {
    id: 'img-type',
    question: 'Che tipo di immagine vi serve?',
    options: [
      { label: 'Foto realistica', nextId: 'photo-budget' },
      { label: 'Illustrazione / arte', nextId: 'art-budget' },
      { label: 'Immagine con testo/scritte leggibili', result: { tools: ['Ideogram 3.0', 'ChatGPT (GPT-4o)'], free: false, note: 'Ideogram è specializzato in tipografia. GPT-4o gestisce bene il testo nelle immagini.' } },
    ],
  },
  {
    id: 'photo-budget',
    question: 'Avete budget disponibile?',
    options: [
      { label: 'No, devo restare sul gratuito', result: { tools: ['Leonardo.ai', 'Microsoft Copilot'], free: true, note: 'Leonardo offre 150 crediti/giorno con FLUX. Copilot è completamente gratuito con DALL-E 3.' } },
      { label: 'Sì, posso investire', result: { tools: ['Midjourney v7', 'Krea', 'Leonardo Pro'], free: false, note: 'Midjourney v7 offre la qualità più alta. Krea permette di confrontare 64+ modelli.' } },
    ],
  },
  {
    id: 'art-budget',
    question: 'Avete budget disponibile?',
    options: [
      { label: 'No, devo restare sul gratuito', result: { tools: ['Leonardo.ai', 'SeaArt'], free: true, note: 'Leonardo con FLUX e Stable Diffusion offre ottimi risultati artistici nel free tier.' } },
      { label: 'Sì, posso investire', result: { tools: ['Midjourney v7'], free: false, note: 'Midjourney è il riferimento per qualità artistica. Nessuna opzione gratuita disponibile.' } },
    ],
  },
  {
    id: 'design-budget',
    question: 'Usate già uno strumento di design?',
    options: [
      { label: 'Canva', result: { tools: ['Canva Magic Media'], free: false, note: 'L\'AI è integrata nei vostri progetti. Include Veo 3 per video. Richiede Canva Pro per uso completo.' } },
      { label: 'Adobe (Photoshop, Illustrator)', result: { tools: ['Adobe Firefly'], free: false, note: 'Addestrato su contenuti con licenza: uso commerciale garantito.' } },
      { label: 'Nessuno, parto da zero', result: { tools: ['Microsoft Designer'], free: true, note: 'Completamente gratuito, interfaccia semplicissima. Il punto di partenza ideale.' } },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Access badge                                                        */
/* ------------------------------------------------------------------ */

function AccessBadge({ access }: { access: AccessTier }) {
  const config: Record<AccessTier, { bg: string; color: string; label: string }> = {
    free: { bg: 'rgba(34,197,94,0.12)', color: 'var(--color-success)', label: 'Gratuito' },
    limited: { bg: 'rgba(249,115,22,0.12)', color: 'var(--color-warning)', label: 'Free limitato' },
    paid: { bg: 'rgba(239,68,68,0.12)', color: 'var(--color-error)', label: 'Solo a pagamento' },
  };
  const c = config[access];
  return (
    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.color }}>
      {c.label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Decision tree component                                             */
/* ------------------------------------------------------------------ */

function DecisionTree() {
  const [path, setPath] = useState<string[]>(['start']);
  const currentNodeId = path[path.length - 1];
  const currentNode = decisionTree.find((n) => n.id === currentNodeId);
  const [result, setResult] = useState<{ tools: string[]; free: boolean; note: string } | null>(null);

  const reset = () => {
    setPath(['start']);
    setResult(null);
  };

  const choose = (option: (typeof decisionTree)[0]['options'][0]) => {
    if (option.result) {
      setResult(option.result);
    } else if (option.nextId) {
      setPath([...path, option.nextId]);
    }
  };

  return (
    <div className="glass-card p-6 md:p-8">
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p className="text-sm text-[var(--text-muted)] mb-2">Risultato:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {result.tools.map((t) => (
                <span key={t} className="px-4 py-2 rounded-xl font-semibold text-sm" style={{
                  background: 'rgba(249,115,22,0.1)',
                  color: 'var(--accent-primary)',
                  border: '1px solid rgba(249,115,22,0.25)',
                }}>
                  {t}
                </span>
              ))}
            </div>
            <p className="text-sm text-[var(--text-secondary)] mb-1">
              {result.free && <span className="text-[var(--color-success)] font-semibold">Opzione gratuita disponibile. </span>}
              {result.note}
            </p>
            <button
              onClick={reset}
              className="mt-4 text-xs px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Ricomincia
            </button>
          </motion.div>
        ) : currentNode ? (
          <motion.div
            key={currentNodeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {/* Breadcrumb */}
            {path.length > 1 && (
              <button
                onClick={() => { setPath(path.slice(0, -1)); setResult(null); }}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors mb-3 flex items-center gap-1"
              >
                &larr; Torna indietro
              </button>
            )}

            <p className="text-lg font-semibold text-[var(--text-primary)] mb-5">
              {currentNode.question}
            </p>

            <div className="space-y-3">
              {currentNode.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => choose(opt)}
                  className="w-full text-left p-4 rounded-xl border border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-[rgba(249,115,22,0.04)] transition-all"
                >
                  {opt.label} &rarr;
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                      */
/* ------------------------------------------------------------------ */

export default function ToolsExplorer() {
  return (
    <div className="space-y-12">
      {/* Categories in sequence */}
      {categories.map((cat, idx) => (
        <div key={cat.id}>
          <AnimatedSection delay={idx * 0.05}>
            <h3 className="heading-subsection mb-2" style={{ color: cat.color }}>{cat.title}</h3>
            <p className="text-sm font-medium text-[var(--text-muted)] mb-3">{cat.subtitle}</p>
            <p className="text-[var(--text-secondary)] mb-6">{cat.explanation}</p>

            {cat.note && (
              <div className="warning-card mb-6">
                <p className="text-sm text-[var(--text-secondary)]">
                  <strong style={{ color: 'var(--accent-primary)' }}>Nota:</strong> {cat.note}
                </p>
              </div>
            )}
          </AnimatedSection>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.06}>
            {cat.tools.map((tool) => (
              <StaggerItem key={tool.name}>
                <div className="glass-card p-5 h-full" style={{ borderLeft: `4px solid ${cat.color}` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <AccessBadge access={tool.access} />
                    {tool.paidOnly && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" style={{
                        background: 'rgba(239,68,68,0.12)',
                        color: 'var(--color-error)',
                        border: '1px solid rgba(239,68,68,0.2)',
                      }}>
                        Nessun piano free
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-1">{tool.name}</h4>
                  <p className="text-sm text-[var(--text-secondary)] mb-2">{tool.desc}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    <span className="font-semibold" style={{ color: cat.color }}>Ideale per:</span> {tool.bestFor}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      ))}

      {/* Decision tree */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">Quale strumento fa per voi?</h3>
          <p className="text-[var(--text-secondary)]">
            Rispondete a qualche domanda e vi indirizziamo allo strumento giusto.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <DecisionTree />
        </AnimatedSection>
      </div>
    </div>
  );
}
