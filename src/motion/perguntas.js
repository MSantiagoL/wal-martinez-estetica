// Perguntas: o título e o acordeão sobem quando a seção entra. Abrir e fechar fica no details nativo.
import { gsap } from 'gsap';

export function perguntas() {
  if (!document.querySelector('.perguntas')) return;
  gsap.from('.perguntas__titulo, .pergunta', {
    y: 22,
    autoAlpha: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.perguntas', start: 'top 78%' },
  });
}
