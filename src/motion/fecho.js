// Fecho: o nome discreto e o convite sobem juntos quando o rodapé entra.
import { gsap } from 'gsap';

export function fecho() {
  if (!document.querySelector('.fecho')) return;
  gsap.from('.fecho__bloco', {
    y: 28,
    autoAlpha: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.fecho', start: 'top 80%' },
  });
}
