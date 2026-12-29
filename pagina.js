{
  const uno = (s) => document.querySelector(s);
  document.documentElement.classList.add('js');

  // Menú del celular
  const abrir = uno('#abrir-menu'), menu = uno('#menu');
  const poner = (si) => { menu.classList.toggle('abierto', si); abrir.setAttribute('aria-expanded', si); abrir.textContent = si ? 'Cerrar' : 'Menú'; };
  abrir.addEventListener('click', () => poner(!menu.classList.contains('abierto')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) poner(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { poner(false); abrir.focus(); } });

  // Pestañas de funciones. Sin JavaScript se ven todas.
  const pestanas = [...document.querySelectorAll('[role=tab]')];
  const elegir = (t) => pestanas.forEach((p) => {
    const si = p === t;
    p.setAttribute('aria-selected', si);
    p.tabIndex = si ? 0 : -1;
    document.getElementById(p.getAttribute('aria-controls')).hidden = !si;
  });
  pestanas.forEach((p, i) => {
    p.addEventListener('click', () => elegir(p));
    p.addEventListener('keydown', (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!paso) return;
      const otra = pestanas[(i + paso + pestanas.length) % pestanas.length];
      elegir(otra);
      otra.focus();
    });
  });
  if (pestanas.length) elegir(pestanas[0]);

  // Ampliar una captura
  const visor = uno('#visor');
  if (visor) {
    document.querySelectorAll('.telefono').forEach((t) => t.addEventListener('click', () => {
      const img = visor.querySelector('img');
      img.src = t.dataset.img;
      img.alt = t.querySelector('img').alt;
      visor.showModal();
    }));
    visor.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') visor.close(); });
  }

  const copiar = uno('#copiar');
  copiar.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copiar.dataset.correo); copiar.textContent = 'Copiado'; }
    catch { copiar.textContent = 'Selecciónalo y cópialo'; }
    setTimeout(() => { copiar.textContent = 'Copiar correo'; }, 2500);
  });
}
