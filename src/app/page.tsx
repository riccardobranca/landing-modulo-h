import { AnimatedSection } from '@/components/AnimatedSection';
import HowItWorks from '@/components/HowItWorks';
import EcosystemLevels from '@/components/EcosystemLevels';
import HistoryTimeline from '@/components/HistoryTimeline';
import ModelComparison from '@/components/ModelComparison';
import PromptSection from '@/components/PromptSection';
import ImageGallery from '@/components/ImageGallery';
import ToolsExplorer from '@/components/ToolsExplorer';

export default function ModuloH() {
  return (
    <main className="gradient-mesh min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-4">MODULO H</p>
            <h1 className="heading-hero mb-6">
              Visual: <span className="text-gradient">Immagini e Video</span> con l&apos;AI
            </h1>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              L&apos;AI pu&ograve; generare immagini da descrizioni testuali e sta iniziando a fare lo
              stesso con i video. Imparerete come funziona, quali strumenti usare, come scrivere
              prompt efficaci, e come creare una foto profilo professionale.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* TL;DR */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="quote-block">
              <strong>TL;DR</strong> — L&apos;AI pu&ograve; generare immagini da descrizioni testuali e sta
              iniziando a fare lo stesso con i video. In questo modulo imparerete come funziona,
              quali strumenti usare, come scrivere prompt efficaci, e soprattutto come creare una
              foto profilo professionale &mdash; uno degli usi pi&ugrave; pratici e immediati.
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-xl my-12" />

      {/* H.1 - Come funziona la generazione di immagini */}
      <section id="come-funziona" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.1</p>
            <h2 className="heading-section mb-4">Come funziona la generazione di immagini</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              I generatori di immagini AI ricevono una descrizione testuale (il &quot;prompt&quot;) e
              producono un&apos;immagine che corrisponde, combinando tutto ci&ograve; che hanno imparato
              durante l&apos;addestramento su milioni di immagini.
            </p>
          </AnimatedSection>

          {/* H.1.1-H.1.4: analogia, diffusion, quirks, modello vs interfaccia */}
          <HowItWorks />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* H.1.5 - I tre livelli dell'ecosistema */}
      <section id="ecosistema" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <EcosystemLevels />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* H.1.6 - Breve storia */}
      <section id="storia" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.1.6</p>
            <h2 className="heading-section mb-4">Breve storia: un&apos;evoluzione rapidissima</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              In soli 4 anni siamo passati da immagini distorte e irriconoscibili a foto
              indistinguibili dalla realt&agrave;.
            </p>
          </AnimatedSection>

          <HistoryTimeline />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* H.2 - Panorama strumenti immagini */}
      <section id="strumenti" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.2</p>
            <h2 className="heading-section mb-4">Panorama strumenti immagini</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Il panorama degli strumenti per generare immagini AI &egrave; vasto. Lo organizziamo in
              categorie chiare per aiutarvi a scegliere.
            </p>
          </AnimatedSection>

          <ToolsExplorer />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* H.2.7 - Confronto modelli (sottosezione pratica di H.2) */}
      <section id="confronto-modelli" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.2.7</p>
            <h2 className="heading-section mb-4">Stesso prompt, modelli diversi</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Lo stesso prompt produce risultati diversi su modelli diversi. Ecco un confronto
              diretto per capire le differenze.
            </p>
          </AnimatedSection>

          <ModelComparison />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* H.3 - Prompt per immagini */}
      <section id="prompt" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.3</p>
            <h2 className="heading-section mb-4">Prompt per immagini</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              La qualit&agrave; dell&apos;immagine dipende dalla qualit&agrave; del prompt. Imparate la formula
              per scrivere prompt efficaci.
            </p>
          </AnimatedSection>

          <PromptSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* H.3.2 - Glossario visivo */}
      <section id="galleria" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">H.3.2</p>
            <h2 className="heading-section mb-4">Glossario visivo: inquadrature, luci e stili</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Vedere come le parole chiave nel prompt cambiano radicalmente il risultato.
            </p>
          </AnimatedSection>

          <ImageGallery />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-[var(--text-muted)] mb-4">Fine Modulo H — Parte 1</p>
          <p className="text-[var(--text-secondary)]">
            Continua: <strong>Modulo H — Parte 2: Video, Editing e Workflow</strong>
          </p>
        </div>
      </footer>
    </main>
  );
}
