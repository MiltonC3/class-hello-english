// Lee HOME_URL desde el meta (cámbialo a "/capacitacion-digita/" si corresponde)
const homeMeta = document.getElementById('home-meta');
const HOME_URL = (homeMeta?.dataset?.home || '/').trim();

// ¿hay referrer del mismo dominio?
const sameHostRef = document.referrer && (() => {
  try { return location.host === new URL(document.referrer).host; }
  catch { return false; }
})();

const btn = document.getElementById('smartBack');
btn.textContent = sameHostRef ? 'Volver' : 'Ir al inicio';
btn.setAttribute(
  'aria-label',
  sameHostRef ? 'Volver a la página anterior' : 'Ir a la página principal'
);

btn.addEventListener('click', () => {
  if (sameHostRef) {
    history.back();
  } else {
    location.href = HOME_URL;
  }
});
