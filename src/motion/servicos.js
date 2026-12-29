// Serviços: no celular, carrossel com o card do centro em destaque; no desktop, a grade fica parada.
export function servicos() {
  const secao = document.querySelector('.servicos');
  if (!secao) return;

  const fila = secao.querySelector('.servicos__fila');
  const dotsBox = secao.querySelector('.servicos__dots');
  const cards = [...fila.querySelectorAll('.prato')];
  if (!fila || !cards.length) return;

  const celular = () => window.innerWidth < 761;
  let ativo = 0;
  let quadro = 0;

  const dots = cards.map((card, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'servicos__dot';
    dot.setAttribute('aria-label', card.querySelector('h3')?.textContent || `Serviço ${i + 1}`);
    dot.addEventListener('click', () => irPara(i));
    dotsBox.append(dot);
    return dot;
  });

  function marcar(i) {
    ativo = i;
    cards.forEach((card, n) => card.classList.toggle('is-ativo', n === i));
    dots.forEach((dot, n) => {
      dot.classList.toggle('is-ativo', n === i);
      dot.setAttribute('aria-current', n === i ? 'true' : 'false');
    });
  }

  function maisPerto() {
    const meio = fila.scrollLeft + fila.clientWidth / 2;
    let melhor = 0;
    let dist = Infinity;
    cards.forEach((card, i) => {
      const centro = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(centro - meio);
      if (d < dist) {
        dist = d;
        melhor = i;
      }
    });
    return melhor;
  }

  function irPara(i) {
    if (!celular()) return;
    const card = cards[i];
    const left = card.offsetLeft - (fila.clientWidth - card.offsetWidth) / 2;
    fila.scrollTo({ left, behavior: 'smooth' });
    marcar(i);
  }

  function atualizar() {
    quadro = 0;
    if (!celular()) return;
    marcar(maisPerto());
  }

  function pedir() {
    if (quadro) return;
    quadro = requestAnimationFrame(atualizar);
  }

  const observador = new IntersectionObserver(
    () => pedir(),
    { root: fila, threshold: [0.45, 0.6, 0.75, 0.9] },
  );
  cards.forEach((card) => observador.observe(card));

  fila.addEventListener('scroll', pedir, { passive: true });
  cards.forEach((card, i) => {
    card.addEventListener('click', () => irPara(i));
  });

  function modo() {
    if (celular()) {
      marcar(maisPerto());
    } else {
      cards.forEach((card) => card.classList.remove('is-ativo'));
      dots.forEach((dot) => dot.classList.remove('is-ativo'));
    }
  }

  addEventListener('resize', modo);
  modo();
  if (celular()) irPara(0);
}
