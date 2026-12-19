import { AfterViewInit, Component, ElementRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Piatto { nome: string; testo: string; foto: string; tag: string; }
interface Topping { id: string; nome: string; colore: string; }
interface Codetta { x: number; dur: number; delay: number; rot: number; col: string; }
interface Scoppio { id: number; x: number; y: number; dx: number; dy: number; col: string; cuore: boolean; }

const COLORI = ['#E8457F', '#F6C928', '#FF8FB1', '#FFB347', '#7FD1C7', '#FFFFFF'];

@Component({
  selector: 'app-root',
  template: `
<div class="avviso">Anteprima di proposta, non è il sito ufficiale di Mamma Che Yogurt. I dati segnati "da verificare" vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="Mamma Che Yogurt, inizio pagina">
    <img src="logo.jpg" alt="" width="64" height="64">
    <span>Mamma <em>Che</em> Yogurt!</span>
  </a>
  <nav>
    <a href="#menu">Menu</a>
    <a href="#coppa">La tua coppa</a>
    <a href="#offerta">Offerta</a>
    <a href="#dove">Dove siamo</a>
  </nav>
  <a class="btn piccolo" [href]="telLink">Chiama</a>
</header>

<main id="top">
  <section class="hero" (click)="scoppia($event)">
    <svg class="glassa" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0h1440v38c-30 0-34 52-62 52s-28-40-58-40-26 70-60 70-30-62-62-62-26 26-56 26-30-48-66-48-34 80-70 80-30-70-64-70-28 30-58 30-34-56-66-56-30 64-64 64-30-40-60-40-30 54-66 54-32-60-62-60-26 22-56 22-34-52-66-52-30 74-66 74-30-58-62-58-28 28-58 28-32-46-64-46-30 60-64 60-32-44-60-44-30 34-60 34-34-54-64-54-28 40-58 40L0 38z"/>
    </svg>
    <div class="codette" aria-hidden="true">
      @for (c of codette; track $index) {
        <i [style.left.%]="c.x" [style.background]="c.col" [style.animation-duration.s]="c.dur"
           [style.animation-delay.s]="c.delay" [style.--rot.deg]="c.rot"></i>
      }
      @for (s of scoppi(); track s.id) {
        <b [class.cuore]="s.cuore" [style.left.px]="s.x" [style.top.px]="s.y" [style.--dx.px]="s.dx" [style.--dy.px]="s.dy" [style.--col]="s.col"></b>
      }
    </div>

    <div class="hero-testo">
      <p class="dove">Sant'Anastasia (NA) · Via G. Verdi 1/3</p>
      <h1 class="titolo" aria-label="Assapora la felicità.">
        @for (l of lettere1; track $index) {<span class="l" aria-hidden="true">{{ l }}</span>}
        <br>
        @for (l of lettere2; track $index) {<span class="l rosa" aria-hidden="true">{{ l === ' ' ? '\u00a0' : l }}</span>}
      </h1>
      <p class="sotto">Yogurt gelato morbido, waffle belgi, crêpes calde e mini pancakes. Tutto preparato al momento, con il cuore di Mamma.</p>
      <div class="azioni">
        <a class="btn" href="#menu">Scopri il menu</a>
        <a class="btn chiaro" [href]="telLink">Chiama {{ tel }}</a>
      </div>
      <p class="num">Tocca lo schermo: piovono codette.</p>
    </div>

    <div class="vetrina">
      <svg class="anello" viewBox="0 0 400 400" aria-hidden="true">
        <defs><path id="giro" d="M200 200m-170 0a170 170 0 1 1 340 0a170 170 0 1 1-340 0"/></defs>
        <text><textPath href="#giro">YOGURT GELATO • WAFFLE • CRÊPES • MINI PANCAKES • WAFFLE STICK •</textPath></text>
      </svg>
      <div class="adesivo"><img src="logo.jpg" alt="Logo di Mamma Che Yogurt: due personaggi cartoon con una coppa di yogurt" width="920" height="975"></div>
      <img class="bolla b1" src="coppa-classica.jpg" alt="" aria-hidden="true">
      <img class="bolla b2" src="mini-pancakes.jpg" alt="" aria-hidden="true">
      <img class="bolla b3" src="coppa-caramello.jpg" alt="" aria-hidden="true">
    </div>
  </section>

  <div class="nastro" aria-hidden="true">
    <div class="scorre">
      @for (r of [0, 1]; track r) {
        @for (p of parole; track $index) {<span>{{ p }}</span><svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3 1.7-1.8 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>}
      }
    </div>
  </div>

  <section id="menu" class="menu">
    <h2 class="sezione">Cosa ti prepara <span class="script">Mamma</span></h2>
    <p class="intro">Le foto sono prese dal profilo Instagram del locale. Prezzi e listino completo da verificare.</p>
    <div class="griglia">
      @for (p of piatti; track p.nome) {
        <article class="card rivela" (pointermove)="inclina($event)" (pointerleave)="raddrizza($event)">
          <div class="foto"><img [src]="p.foto" [alt]="p.nome" loading="lazy" width="600" height="600"><span class="tag">{{ p.tag }}</span></div>
          <h3>{{ p.nome }}</h3>
          <p>{{ p.testo }}</p>
        </article>
      }
    </div>
  </section>

  <section id="coppa" class="coppa">
    <div class="coppa-testo rivela">
      <h2 class="sezione">Componi la tua coppa</h2>
      <p>Parti dal nostro yogurt gelato e aggiungi quello che ti fa felice. Tocca i topping e guardali cadere nella coppa.</p>
      <div class="topping" role="group" aria-label="Topping">
        @for (t of toppings; track t.id) {
          <button type="button" [class.on]="scelti().includes(t.id)" [attr.aria-pressed]="scelti().includes(t.id)"
                  [style.--c]="t.colore" (click)="toggle(t.id)">{{ t.nome }}</button>
        }
      </div>
      <p class="riepilogo" aria-live="polite">{{ riepilogo() }}</p>
      @if (scelti().length) {<button type="button" class="svuota" (click)="svuota()">Ricomincia</button>}
      <p class="nota">Topping visti nelle foto e negli scontrini pubblicati dal locale. Gusti disponibili e prezzi da verificare.</p>
    </div>
    <div class="coppa-disegno" aria-hidden="true">
      <svg viewBox="0 0 300 380">
        <ellipse cx="150" cy="360" rx="95" ry="12" class="ombra"/>
        <g class="gelato">
          <path d="M70 200c-20-6-18-40 10-42 0-30 30-44 52-34 10-26 52-28 60 2 28-4 46 26 30 48 26 6 24 38 0 40z" fill="#FFF7E6" stroke="#F3D9B8" stroke-width="3"/>
          <path d="M110 150c14 6 34 6 50-4M95 182c22 8 66 8 100-2" stroke="#F3D9B8" stroke-width="3" fill="none" stroke-linecap="round"/>
        </g>
        @if (ha('frutti')) {<g class="cade"><path d="M88 176c10 4 8 22 2 26M140 140c6 10 0 30-4 36M198 168c8 8 6 22 0 28" stroke="#C81D4A" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="160" cy="132" r="9" fill="#D7264F"/><circle cx="120" cy="164" r="8" fill="#B5173F"/></g>}
        @if (ha('nutella')) {<g class="cade d1"><path d="M76 168c30-20 70 12 110-8s30 8 40 14M98 136c24-10 50 10 92-4" stroke="#5A2E1A" stroke-width="8" fill="none" stroke-linecap="round"/></g>}
        @if (ha('caramello')) {<g class="cade d2"><path d="M80 186c40 10 90-22 140 0M110 118c20 14 60 6 80 16" stroke="#D9932A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M214 186c4 10 4 18 0 26" stroke="#D9932A" stroke-width="7" stroke-linecap="round"/></g>}
        @if (ha('lotus')) {<g class="cade d3"><rect x="150" y="92" width="34" height="34" rx="5" fill="#C97B3A" transform="rotate(18 167 109)"/><circle cx="167" cy="109" r="9" fill="none" stroke="#A35F28" stroke-width="2"/>@for (b of briciole; track $index) {<rect [attr.x]="b[0]" [attr.y]="b[1]" width="7" height="6" rx="2" fill="#C97B3A"/>}</g>}
        @if (ha('granella')) {<g class="cade d4">@for (g of granella; track $index) {<rect [attr.x]="g[0]" [attr.y]="g[1]" width="9" height="4" rx="2" [attr.fill]="g[2]" [attr.transform]="'rotate(' + g[3] + ' ' + g[0] + ' ' + g[1] + ')'"/>}</g>}
        <path d="M60 200h180l-26 150H86z" fill="#F6C928" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
        <path d="M62 202h176l-4 22H66z" fill="#FFF1B8"/>
        <path d="M100 250c16 18 84 18 100 0" stroke="#C92F68" stroke-width="6" fill="none" stroke-linecap="round"/>
        <text x="150" y="300" text-anchor="middle" class="cup-scritta">Mamma</text>
      </svg>
    </div>
  </section>

  <section id="offerta" class="offerta">
    <img class="rivela" src="natale.jpg" alt="Locandina Natale a Casa con Mamma: 1 crêpes e 2 waffle stick a 9,99 euro" width="407" height="458" loading="lazy">
    <div class="rivela">
      <p class="etichetta">Offerta di dicembre</p>
      <h2 class="sezione">Natale a casa con Mamma</h2>
      <p class="prezzo"><span>1 crêpes + 2 waffle stick</span><strong>9,99 €</strong></p>
      <p>Con una crema a scelta e una granella per ogni portata. Valida per tutto il mese di dicembre, come da locandina pubblicata su Instagram.</p>
      <div class="conto" aria-live="polite">
        @if (giorni() > 0) {<strong>{{ giorni() }}</strong><span>{{ giorni() === 1 ? 'giorno rimasto' : 'giorni rimasti' }} per approfittarne</span>}
        @else {<span>Offerta conclusa: le prossime arrivano su Instagram.</span>}
      </div>
    </div>
  </section>

  <section class="storia">
    <div class="storia-foto rivela">
      <img src="soft-caramello.jpg" alt="Yogurt gelato con caramello versato sopra" width="600" height="600" loading="lazy">
      <span class="sticker">Fatto al momento</span>
    </div>
    <div class="rivela">
      <h2 class="sezione">Non è solo yogurt</h2>
      <blockquote>
        <p>"È lo yogurt che ha accompagnato la mia adolescenza, quello che mi ha fatto sognare, che ho mangiato per 17 lunghi anni, giorno dopo giorno, fino a vedere prendere forma tutto ciò che oggi è Mamma che Yogurt!"</p>
      </blockquote>
      <p>Per questo nel locale si chiama <strong>The Prince</strong>: è il re dei ricordi, il gusto che ha dato inizio a tutto. Vieni a provarlo e scopri perché, per Mamma, non è solo yogurt… ma molto di più.</p>
      <p class="fonte">Parole del titolare, dal post Instagram del locale.</p>
    </div>
  </section>

  <section class="galleria" aria-label="Dietro al bancone">
    <div class="galleria-testa">
      <h2 class="sezione">Dietro al bancone</h2>
      <div class="frecce">
        <button type="button" aria-label="Foto precedente" (click)="scorri(-1)">‹</button>
        <button type="button" aria-label="Foto successiva" (click)="scorri(1)">›</button>
      </div>
    </div>
    <div class="striscia" #striscia tabindex="0" (keydown.arrowleft)="scorri(-1)" (keydown.arrowright)="scorri(1)">
      @for (g of galleria; track g.src) {
        <figure><img [src]="g.src" [alt]="g.alt" loading="lazy" width="600" height="600"><figcaption>{{ g.alt }}</figcaption></figure>
      }
    </div>
  </section>

  <section id="dove" class="dove-sez">
    <div class="info rivela">
      <h2 class="sezione">Passa a trovarci</h2>
      <dl>
        <div><dt>Indirizzo</dt><dd>Via G. Verdi 1/3, 80048 Sant'Anastasia (NA)<br><small>da Google Maps</small></dd></div>
        <div><dt>Giorni</dt><dd>Aperti dal martedì alla domenica. Lunedì chiuso fino a fine febbraio.<br><small>Orari di apertura da verificare</small></dd></div>
        <div><dt>Telefono</dt><dd><a [href]="telLink">{{ tel }}</a><br><small>da Google Maps, da verificare</small></dd></div>
        <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/mammacheyogurt/" target="_blank" rel="noopener">&#64;mammacheyogurt</a></dd></div>
      </dl>
      <div class="azioni">
        <a class="btn" [href]="mappa" target="_blank" rel="noopener">Apri in Maps</a>
        <a class="btn chiaro" href="https://www.instagram.com/mammacheyogurt/" target="_blank" rel="noopener">Seguici</a>
      </div>
    </div>
    <div class="voto rivela">
      <img src="insegna.jpg" alt="L'insegna illuminata di Mamma Che Yogurt con la glassa che cola" width="335" height="449" loading="lazy">
      <div class="stelle">
        <strong>4,3</strong>
        <span class="riga">@for (s of [1,2,3,4,5]; track s) {<svg viewBox="0 0 24 24" [class.mezza]="s === 5"><path d="M12 2l3 6.6 7.2.7-5.4 4.9 1.6 7.1L12 17.6 5.6 21.3l1.6-7.1L1.8 9.3 9 8.6z"/></svg>}</span>
        <span>su 11 recensioni Google</span>
      </div>
    </div>
  </section>
</main>

<footer class="piede">
  <p class="logo-piede">Mamma <em>Che</em> Yogurt!</p>
  <p>Assapora la felicità · Sant'Anastasia (NA)</p>
  <p class="credito">Anteprima realizzata da <strong>Framartech Cloud Solutions</strong> (&#64;framartech) come proposta di sito. Foto e logo dal profilo Instagram pubblico del locale.</p>
</footer>
`,
})
export class App implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef<HTMLElement>);
  private ctx?: gsap.Context;
  private nId = 0;

  tel = '081 1924 5182';
  telLink = 'tel:+390811924' + '5182';
  mappa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent("Mamma Che Yogurt Via Verdi Sant'Anastasia");

  lettere1 = 'Assapora'.split('');
  lettere2 = 'la felicità.'.split('');
  parole = ['Yogurt gelato', 'Waffle belgi', 'Crêpes', 'Mini pancakes', 'Waffle stick', 'Cornetti', 'The Prince'];

  piatti: Piatto[] = [
    { nome: 'Yogurt gelato', tag: 'Il cuore di Mamma', foto: 'coppa-classica.jpg', testo: 'Soft, cremoso e fresco, servito in coppa e da personalizzare con salse e granelle.' },
    { nome: 'Salse e topping', tag: 'A scelta', foto: 'coppa-caramello.jpg', testo: 'Caramello, Nutella, Lotus, frutti rossi: colati sopra lo yogurt davanti a te.' },
    { nome: 'Waffle belga e waffle stick', tag: 'Caldi', foto: 'waffle-impasto.jpg', testo: "L'impasto versato sulla piastra e cotto al momento, da mangiare al tavolo o a passeggio." },
    { nome: 'Crêpes', tag: 'Al momento', foto: 'crepe-impasto.jpg', testo: 'Stese sulla piastra e farcite con la crema che preferisci.' },
    { nome: 'Mini pancakes', tag: 'In box', foto: 'mini-pancakes.jpg', testo: 'Morbidi e dorati, nella box piccola da 10 pezzi con Nutella o la tua crema.' },
    { nome: 'Cornetti', tag: 'Anche a colazione', foto: 'cornetto.jpg', testo: 'Sfogliati e dorati, perfetti con un giro di crema.' },
  ];

  toppings: Topping[] = [
    { id: 'nutella', nome: 'Nutella', colore: '#5A2E1A' },
    { id: 'caramello', nome: 'Caramello', colore: '#D9932A' },
    { id: 'frutti', nome: 'Frutti rossi', colore: '#C81D4A' },
    { id: 'lotus', nome: 'Lotus', colore: '#C97B3A' },
    { id: 'granella', nome: 'Granella', colore: '#E8457F' },
  ];
  briciole = [[100, 150], [122, 128], [188, 142], [206, 176], [92, 186], [140, 176]];
  granella = Array.from({ length: 26 }, (_, i) => [78 + ((i * 53) % 150), 118 + ((i * 37) % 76), COLORI[i % 5], (i * 47) % 180]);

  galleria = [
    { src: 'erogazione.jpg', alt: 'Lo yogurt gelato appena erogato' },
    { src: 'salsa-frutti-rossi.jpg', alt: 'Salsa ai frutti rossi' },
    { src: 'pancake.jpg', alt: 'Pancake girato sulla piastra' },
    { src: 'coppa-granella.jpg', alt: 'Coppa con granella' },
    { src: 'pancake-piastra.jpg', alt: 'Pancake dorato' },
    { src: 'soft-caramello.jpg', alt: 'Yogurt con caramello' },
  ];

  codette: Codetta[] = Array.from({ length: 34 }, (_, i) => ({
    x: (i * 29) % 100, dur: 6 + (i % 7), delay: -((i * 1.3) % 12), rot: (i * 53) % 360, col: COLORI[i % COLORI.length],
  }));
  scoppi = signal<Scoppio[]>([]);
  scelti = signal<string[]>([]);
  giorni = signal(0);

  riepilogo = computed(() => {
    const n = this.scelti().map((id) => this.toppings.find((t) => t.id === id)!.nome);
    return n.length ? 'La tua coppa: yogurt gelato con ' + n.join(', ').replace(/, ([^,]*)$/, ' e $1') + '.' : 'La tua coppa: yogurt gelato al naturale.';
  });

  private riduci = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    const oggi = new Date();
    const fine = new Date(oggi.getFullYear(), 11, 31, 23, 59);
    this.giorni.set(oggi.getMonth() === 11 ? Math.ceil((fine.getTime() - oggi.getTime()) / 864e5) : 0);
  }

  ha(id: string) { return this.scelti().includes(id); }
  toggle(id: string) { this.scelti.update((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])); }
  svuota() { this.scelti.set([]); }

  scoppia(e: MouseEvent) {
    if (this.riduci || (e.target as HTMLElement).closest('a,button')) return;
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    const nuovi = Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2, r = 60 + Math.random() * 70;
      return { id: ++this.nId, x, y, dx: Math.cos(a) * r, dy: Math.sin(a) * r, col: COLORI[i % COLORI.length], cuore: i % 4 === 0 };
    });
    this.scoppi.update((s) => [...s, ...nuovi].slice(-70));
    const ids = new Set(nuovi.map((n) => n.id));
    setTimeout(() => this.scoppi.update((s) => s.filter((n) => !ids.has(n.id))), 1000);
  }

  inclina(e: PointerEvent) {
    if (this.riduci || e.pointerType !== 'mouse') return;
    const c = e.currentTarget as HTMLElement, b = c.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width - 0.5, py = (e.clientY - b.top) / b.height - 0.5;
    c.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-6px)`;
  }
  raddrizza(e: PointerEvent) { (e.currentTarget as HTMLElement).style.transform = ''; }

  scorri(dir: number) {
    const s = this.el.nativeElement.querySelector('.striscia') as HTMLElement;
    s.scrollBy({ left: dir * s.clientWidth * 0.8, behavior: this.riduci ? 'auto' : 'smooth' });
  }

  ngAfterViewInit() {
    if (this.riduci) return;
    const root = this.el.nativeElement;
    this.ctx = gsap.context(() => {
      gsap.from('.titolo .l', { y: 80, rotate: () => gsap.utils.random(-25, 25), opacity: 0, duration: 0.9, ease: 'back.out(2.2)', stagger: 0.035 });
      gsap.from('.hero .dove, .hero .sotto, .hero .azioni, .hero .num', { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, delay: 0.5 });
      gsap.from('.adesivo', { scale: 0.3, rotate: -30, opacity: 0, duration: 1.1, ease: 'elastic.out(1, 0.55)', delay: 0.2 });
      gsap.from('.bolla', { scale: 0, duration: 0.8, ease: 'back.out(2)', stagger: 0.15, delay: 0.7 });
      gsap.from('.glassa', { scaleY: 0, transformOrigin: 'top', duration: 1.2, ease: 'elastic.out(1, 0.4)' });
      gsap.utils.toArray<HTMLElement>('.rivela').forEach((r, i) => {
        gsap.from(r, { y: 60, opacity: 0, rotate: i % 2 ? 2 : -2, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 88%' } });
      });
      gsap.to('.bolla.b1', { yPercent: -40, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.bolla.b3', { yPercent: -70, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.nastro .scorre', { xPercent: -12, scrollTrigger: { trigger: '.nastro', start: 'top bottom', end: 'bottom top', scrub: true } });
    }, root);
  }

  ngOnDestroy() { this.ctx?.revert(); }
}
