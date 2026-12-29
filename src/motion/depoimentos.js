// Depoimentos: os cards e a foto sobem juntos quando a seção entra.
import { gsap } from 'gsap';

export function depoimentos() {
  if (!document.querySelector('.depoimentos')) return;
  gsap.from('.depoimentos__titulo, .depoimento, .depoimentos__foto', {
    y: 24,
    autoAlpha: 0,
    duration: 0.8,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.depoimentos', start: 'top 78%' },
  });
}
