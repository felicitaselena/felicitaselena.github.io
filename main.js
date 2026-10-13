// Menú desplegable en mobile (< 900 px).
const boton = document.querySelector('.menu__boton');
const lista = document.getElementById('menu-lista');
const escritorio = window.matchMedia('(min-width: 900px)');

function setAbierto(abierto) {
  boton.setAttribute('aria-expanded', String(abierto));
  lista.hidden = !abierto && !escritorio.matches;
}

if (boton && lista) {
  setAbierto(false);

  boton.addEventListener('click', () => {
    setAbierto(boton.getAttribute('aria-expanded') !== 'true');
  });

  lista.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) setAbierto(false);
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
      setAbierto(false);
      boton.focus();
    }
  });

  escritorio.addEventListener('change', () => setAbierto(false));
}

// Ventana con los datos para transferir.
document.querySelectorAll('[data-abrir]').forEach((boton) => {
  const dialogo = document.getElementById(boton.dataset.abrir);
  if (!dialogo) return;

  boton.addEventListener('click', () => dialogo.showModal());

  dialogo.addEventListener('click', (evento) => {
    // Cierra con la ✕ o al tocar fuera del recuadro.
    if (evento.target.closest('[data-cerrar]') || evento.target === dialogo) dialogo.close();
  });
});

// Botones "Copiar" del alias y el CBU.
document.querySelectorAll('[data-copiar]').forEach((boton) => {
  boton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(boton.dataset.copiar);
      boton.textContent = '¡Copiado!';
    } catch {
      boton.textContent = 'No se pudo copiar';
    }
    setTimeout(() => (boton.textContent = 'Copiar'), 2000);
  });
});
