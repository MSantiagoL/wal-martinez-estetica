// Áreas de cuidado: a foto entra, os marcadores estalam e o botão sobe.
import { gsap } from 'gsap';

export function areas() {
  if (!document.querySelector('.areas')) return;
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: '.areas', start: 'top 76%' },
  });
  tl.from('.areas__cabeca', { y: 22, autoAlpha: 0, duration: 0.7 })
    .from('.areas__foto', { y: 28, autoAlpha: 0, duration: 0.8 }, 0.1)
    .from('.areas__ponto', { scale: 0, duration: 0.45, stagger: 0.06, ease: 'back.out(2)' }, 0.35)
    .from('.areas__marca', { autoAlpha: 0, duration: 0.45, stagger: 0.06 }, 0.4)
    .from('.areas__botao', { y: 16, autoAlpha: 0, duration: 0.5 }, 0.55);
}
