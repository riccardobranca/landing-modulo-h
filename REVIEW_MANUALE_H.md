# Review Critica — Modulo H Manuale Markdown

## Data review: 6 Feb 2026

---

## H.1 — Come funziona (righe 7-208): ECCELLENTE

**Punti di forza:**
- L'analogia dello scultore (riga 35) e della TV senza segnale (riga 27) sono perfette per il target
- La tabella LLM vs Diffusion (riga 43-47) e il callout su GPT-4o che li combina (riga 48) sono didatticamente eccellenti
- H.1.3 (perché certe cose funzionano meglio) collega perfettamente la teoria alla pratica
- H.1.5 (tre livelli) con la metafora del centro commerciale e l'esempio concreto FLUX su 3 piattaforme è chiaro
- La timeline H.1.6 è completa e ben formattata

**Problemi trovati:**

1. **Riga 75**: `Imagen 3 / Nano Banana` — **ERRORE**. Nano Banana Pro è un modello di Higgsfield, NON di Google. Google usa Imagen 3 in Gemini. La riga dovrebbe dire solo `Imagen 3` con `Gemini` come dove trovarlo.

2. **Riga 582**: `da piu importanza` — mancano due accenti: dovrebbe essere `dà più importanza`.

---

## H.2 — Panorama strumenti (righe 212-498): MOLTO BUONO

**Punti di forza:**
- L'organizzazione in categorie A-F è chiara
- I "quando usarlo" per ogni tool sono utilissimi
- Il percorso consigliato alla fine (riga 493-497) è perfetto
- Le emoji per free tier sono un buon sistema visivo

**Problemi trovati:**

3. **H.2.5 (Open Source, riga 412-420) è troppo breve e troppo liquidatorio**. Dice "richiedono competenze tecniche avanzate" e basta, ma non menziona che molti studenti potrebbero usare **ComfyUI con interfacce semplificate** o che esistono **one-click installer** (Pinokio, EasyDiffusion). Per un corso che vuole dare panoramica completa, 8 righe sono poche — almeno menzionare che l'opzione esiste per chi ha un PC gaming decente.

4. **Manca la menzione di Recraft nella H.2.2 (piattaforme dedicate)**. Recraft ha un free tier, è molto forte per loghi/SVG/vettoriali, ed è un player rilevante nel 2026. È menzionato solo nella lista H.2.8 (riga 465) come footnote — merita più spazio dato che riempie una nicchia che nessun altro copre bene (generazione vettoriale).

---

## H.3 — Prompt per immagini (righe 501-655): BUONO

**Punti di forza:**
- La formula è chiara e memorabile
- Il glossario visivo (H.3.2) è una reference utile
- H.3.3 sul mito delle "stringhe magiche" è importantissimo e ben fatto
- H.3.4 bilanciato e corretto
- Gli esempi pratici commentati (H.3.6) sono azzeccati per il target

**Problemi trovati:**

5. **H.3.5 (Iterare e raffinare, riga 629-637) è TROPPO breve** — solo 8 righe per un concetto fondamentale. Manca:
   - Come funziona l'iterazione nei diversi tool (ChatGPT = conversazione, Leonardo = variation/remix, Midjourney = vary)
   - Il concetto di **seed** (lo stesso seed + prompt = stesso risultato, utile per iterare cambiando solo un dettaglio)
   - **Img2img**: usare un'immagine come punto di partenza per la generazione, non solo testo. È una tecnica fondamentale che non è menzionata da nessuna parte nel manuale.

6. **Manca completamente img2img / image reference**. Questo è un gap significativo. La maggior parte delle piattaforme (Leonardo, Midjourney, ChatGPT, Krea) permette di caricare un'immagine come riferimento e generare varianti. È probabilmente il modo più pratico per ottenere risultati controllati, ed è assente dal manuale.

---

## H.4 — Editing e manipolazione (righe 658-716): DEBOLE — la sezione più problematica

Questa è la sezione che ha bisogno di più lavoro. In confronto alla profondità di H.1-H.3, sembra scritta di fretta.

**Problemi trovati:**

7. **H.4.2 Inpainting (righe 679-687)**: Solo 9 righe per uno degli strumenti più utili e usati. Manca:
   - Un esempio pratico step-by-step (come fate per remove.bg nell'esercizio H.7)
   - Dove farlo concretamente: Leonardo ha un inpainting eccellente e gratuito, ChatGPT permette di selezionare aree e chiedere modifiche
   - La differenza tra "inpainting generativo" (l'AI crea qualcosa di nuovo) e "inpainting rimozione" (l'AI riempie come se l'oggetto non ci fosse)

8. **H.4.3 Outpainting (righe 689-699)**: Idem, troppo breve. Non spiega che ChatGPT lo fa in modo conversazionale ("espandi l'immagine a destra") che è semplicissimo e perfetto per il target.

9. **H.4.4 Upscaling (righe 701-709)**: Menziona Upscayl ma non spiega che il modo più semplice è usare Krea (upscale fino a 22K, gratis con limiti) o Leonardo (upscale integrato nei crediti giornalieri). Per studenti non-tecnici, un'app desktop da scaricare è un ostacolo.

10. **H.4.5 Style Transfer (righe 711-715)**: Solo 3 righe. È l'unica sotto-sezione che potrebbe essere semplicemente eliminata — o espansa seriamente. Così com'è, non insegna nulla.

11. **Manca completamente: Face Swap**. Higgsfield, Reface, e molti altri tool lo offrono. È un argomento delicato (si collega all'etica) ma molto cercato dagli studenti. Almeno menzionarlo con i dovuti avvertimenti etici sarebbe utile.

12. **Manca un esercizio per H.4**. Sarebbe utile un esercizio pratico: "prendete una vostra foto, usate cleanup.pictures per rimuovere un elemento, poi usate Leonardo per inpainting" — 10 minuti, molto concreto.

---

## H.5 — Video AI (righe 719-891): BUONO ma con lacune

**Punti di forza:**
- H.5.2 con i tool è ben organizzato
- H.5.3 su Sora/Veo è molto chiaro e aggiornato, specialmente la tabella Veo multi-piattaforma
- H.5.5 glossario movimenti camera è utile
- H.5.6 Avatar/Talking Head è ben scritto con esempio pratico dell'azienda multilingue

**Problemi trovati:**

13. **Manca completamente una sezione "Prompt per video"** — analoga a H.3 per le immagini. I prompt per video sono DIVERSI da quelli per immagini: devono descrivere il movimento, la camera, la durata della scena, e spesso le transizioni. Serve almeno una sotto-sezione H.5.x che insegni:
    - La struttura: soggetto + azione + movimento camera + durata + mood
    - Esempi pratici commentati
    - La differenza tra descrivere per text-to-video vs fornire istruzioni per image-to-video

14. **H.5.4 (casi d'uso realistici, righe 824-836)** è troppo astratto. Sarebbe molto più utile con 2-3 esempi concreti: "Mario, recruiter, usa Kling per creare un teaser di 5 secondi da mettere su LinkedIn per una job opening. Risultato: 3x engagement rispetto al post con solo testo."

15. **Manca: pricing/costi video**. I video AI costano MOLTO di più delle immagini. Un'immagine costa $0.01-0.05, un video può costare $0.50-2.00. Per studenti con budget limitato questo è cruciale. Basterebbe una tabellina indicativa.

16. **Manca un esercizio per i video**. Suggerimento: "Scegliete una delle immagini generate nell'esercizio H.7. Usate Kling (klingai.com, free tier) per animarla con un movimento camera. Confrontate text-to-video vs image-to-video." — 15 minuti, molto formativo.

---

## H.6 — Etica (righe 895-957): SUFFICIENTE ma incompleto

**Punti di forza:**
- I consigli pratici su quando dichiarare sono utili
- La menzione di C2PA è importante

**Problemi trovati:**

17. **"Copyright delle immagini generate" (riga 899)** — La sezione dice "la maggior parte vi concede i diritti commerciali" ma non menziona che in molte giurisdizioni (inclusi gli USA dopo la ruling del Copyright Office 2023) **le immagini puramente AI-generated potrebbero non essere copyrightable**. Questo è rilevante per chi vuole proteggere le proprie creazioni.

18. **Manca: EU AI Act**. L'AI Act europeo è in vigore e ha implicazioni dirette per chi usa AI generativa (obbligo di dichiarare contenuti AI-generated in certi contesti, regole per deepfake). Per un corso rivolto a persone in EU, è un'omissione significativa. Basterebbero 5-6 righe.

19. **Manca: bias nei modelli**. I modelli tendono a generare certi tipi di persone/scene più di altri (bias di genere, etnia, età). È un argomento didatticamente importante e facilmente dimostrabile — chiedi "a professional" e vedrai certi pattern. Va almeno menzionato.

---

## H.7 — Esercizio foto profilo (righe 960-1131): ECCELLENTE

Questa è la sezione meglio scritta di tutto il modulo. Il workflow step-by-step, i prompt per ogni fase, il troubleshooting dettagliato, i criteri di successo con checklist — tutto perfetto.

**Un solo problema:**

20. **Numerazione confusa degli esercizi (righe 1134 e 1175)**. L'"Esercizio H.7" (confronto generatori) e l'"Esercizio H.8" (grafica CV) appaiono DENTRO la sezione H.7, il che crea confusione. Dovrebbero essere sezioni separate (H.8 e H.9) oppure rinumerati come H.7.6 e H.7.7 per chiarire che sono sotto-esercizi.

---

## RIEPILOGO PROBLEMI per priorità

### Da correggere subito (errori):
| # | Cosa | Dove |
|---|------|------|
| 1 | "Imagen 3 / Nano Banana" — Nano Banana NON è di Google | Riga 75 |
| 2 | "da piu importanza" — mancano accenti | Riga 582 |

### Da migliorare (sezioni deboli):
| # | Cosa | Impatto |
|---|------|---------|
| 7-10 | **H.4 intero** — troppo breve, serve profondità | ALTO |
| 13 | **Prompt per video** mancante | ALTO |
| 5-6 | **Img2img** assente + H.3.5 troppo breve | MEDIO-ALTO |
| 16 | **Esercizio video** mancante | MEDIO |
| 12 | **Esercizio editing** mancante | MEDIO |
| 18 | **EU AI Act** non menzionato | MEDIO |
| 19 | **Bias nei modelli** non menzionato | MEDIO |

### Miglioramenti suggeriti (nice to have):
| # | Cosa |
|---|------|
| 3 | H.2.5 Open Source troppo liquidatorio |
| 4 | Recraft merita più spazio in H.2.2 |
| 14 | H.5.4 troppo astratto, serve esempio concreto |
| 15 | Pricing video mancante |
| 17 | Copyright - chiarire copyrightability |
| 20 | Numerazione esercizi confusa |
