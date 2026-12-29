// Ordem de inicialização. O CSS não entra por aqui: ele vem por <link> no index.html (src/styles/site.css), senão no
// dev do Vite a página aparece crua por um instante a cada recarregamento.
//   1. espera as fontes e mede as palavras com data-fit
//   2. cria as animações presas à rolagem (hero, dia, fecho) e o carrossel de serviços
//   3. roda a abertura com a rolagem parada, libera a rolagem e toca a entrada do hero
// ?pronto pula a abertura e a entrada (para conferir uma seção depressa).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smooth } from './motion/smooth.js';
import { fit } from './motion/fit.js';
import { loader } from './motion/loader.js';
import { heroEntrada, heroScroll } from './motion/hero.js';
import { dia } from './motion/dia.js';
import { panorama } from './motion/panorama.js';
import { servicos } from './motion/servicos.js';
import { mural } from './motion/mural.js';
import { depoimentos } from './motion/depoimentos.js';
import { perguntas } from './motion/perguntas.js';
import { areas } from './motion/areas.js';
import { fecho } from './motion/fecho.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const html = document.documentElement;
const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const semEntrada = reduzido || new URLSearchParams(location.search).has('pronto');
document.body.classList.add('carregando');

// as fontes que as palavras gigantes e o japonês usam, com o texto de cada uma (o navegador baixa só o que precisa)
const fonte = (el, peso) => `${peso ?? getComputedStyle(el).fontWeight} 100px ${getComputedStyle(el).fontFamily}`;
const fontes = Promise.all([
  ...[...document.querySelectorAll('[data-fit], [lang="ja"]')].map((el) => document.fonts.load(fonte(el), el.textContent.trim() || 'A')),
  document.fonts.load(fonte(document.body, 500)),
  document.fonts.load(fonte(document.body, 700)),
]).catch(() => {});
// os recortes do hero decodificados antes de a abertura sair
const imagens = [...document.querySelectorAll('.hero img')].map((img) => img.decode().catch(() => {}));

const pronto = Promise.all([fontes, ...imagens]);

const lenis = smooth();
lenis.stop();

await fontes;
document.querySelectorAll('[data-fit]').forEach((el) => fit(el, Number(el.dataset.fit) || 0.9));
// o pé do nome do hero (a etiqueta cola nele): 0,766 do corpo abaixo do topo da palavra, medido depois do data-fit
const palavra = document.querySelector('.hero__palavra');
const pe = () => palavra?.parentElement.style.setProperty('--pe-palavra', `${palavra.offsetTop + parseFloat(getComputedStyle(palavra).fontSize) * 0.766}px`);
pe();
addEventListener('resize', pe);

if (!reduzido) {
  heroScroll();
}
dia(lenis);
panorama();
servicos();
mural();
if (!reduzido) {
  depoimentos();
  perguntas();
  areas();
  fecho();
}

const entrada = semEntrada ? null : heroEntrada().pause();
await loader(pronto, semEntrada);
document.body.classList.remove('carregando');
lenis.start();
entrada?.play();
ScrollTrigger.refresh();
requestAnimationFrame(() => requestAnimationFrame(() => html.classList.add('assentou')));

addEventListener('load', () => ScrollTrigger.refresh());
