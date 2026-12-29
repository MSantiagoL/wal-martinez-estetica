// Serviços: seção presa, os cards atravessam a tela com a rolagem.
import { gsap } from 'gsap';

export function servicos() {
  const secao = document.querySelector('.servicos');
  if (!secao) return;
  const fila = secao.querySelector('.servicos__fila');
  const celular = () => window.innerWidth < 760;
  const margem = () => (celular() ? 20 : window.innerWidth * 0.06);
  // no celular o primeiro card já entra inteiro; no desktop a fila chega pela direita
  const inicio = () => (celular() ? margem() : window.innerWidth * 0.7);
  const fim = () => window.innerWidth - fila.offsetWidth - margem();

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: secao,
      start: 'top top',
      end: () => `+=${inicio() - fim()}`,
      pin: secao.querySelector('.servicos__palco'),
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });
  tl.fromTo(fila, { x: inicio }, { x: fim, ease: 'none', duration: 1 }, 0);
}
