async function init() {
  const res = await fetch('https://script.google.com/macros/s/AKfycbxLgJJXGNxgQO-hUayj-cfijZiI2nRQogWfk9zvA5lkkkAYt_qSRV3fLoiW1LZRpL-n8w/exec');
  const villas = await res.json();

  const layout = document.getElementById('layout');
  const tooltip = document.getElementById('tooltip');

  const lw = layout.offsetWidth;
  const lh = layout.offsetHeight;

  

  let panzoom;


 


  villas.forEach(v => {
    const d = document.createElement('div');
    d.className = `villa-dot ${normalizeStatus(v.status)}`;
    d.style.left = (v.x / 100) * lw + 'px';
    d.style.top = (v.y / 100) * lh + 'px';

    d.addEventListener('mouseenter', () => showTooltip(v, tooltip));
    d.addEventListener('mousemove', moveTooltip);
    d.addEventListener('mouseleave', () => tooltip.style.display = 'none');
    d.addEventListener('click', () => openModal(v));

    layout.appendChild(d);
  });
}

/* Tooltip logic */
function showTooltip(v, tooltip) {
  tooltip.style.display = 'block';

  tooltip.innerHTML = `
    <div class="villa-title">Villa No:  ${v.id}</div>
    <div class="row"><span>Facing:</span><span>  ${  v.type || '—'}</span></div>
    <span class="row">Status:  ${capitalize(  v.status)}</span>
  `;

  const s = v.status.toLowerCase();
  if (s.includes('avail')) tooltip.style.borderLeftColor = '#6fcf97';
  else if (s.includes('sold')) tooltip.style.borderLeftColor = '#eb5757';
  else tooltip.style.borderLeftColor = '#f2c94c';
}

function moveTooltip(e) {
  const t = document.getElementById('tooltip');
  const pad = 12;
  t.style.left = e.clientX + pad + 'px';
  t.style.top = e.clientY + pad + 'px';
}

const panzoom = Panzoom(layout, {
  maxScale: 5,
  minScale: 0.4,
  contain: 'outside',
});


/* Modal */
function openModal(v) {
  document.getElementById('mVilla').innerText = `Villa No: ${v.id}`;
  document.getElementById('mStatus').innerText = capitalize(v.status);
  document.getElementById('mFacing').innerText = v.type || '—';
  document.getElementById('mVarient').innerText = v.notes || '—';
  document.getElementById('villaModal').style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('closeModal');
  const modal = document.getElementById('villaModal');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }
});


/* Helpers */
function normalizeStatus(s) {
  s = (s || '').toLowerCase();
  if (s.includes('avail')) return 'available';
  if (s.includes('sold')) return 'sold';
  if (s.includes('reserve')) return 'reserved';
  return 'sold';
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

function checkOrientation() {
  const notice = document.getElementById('rotateNotice');
  if (!notice) return;

  if (window.innerHeight > window.innerWidth) {
    notice.style.display = 'block';
  } else {
    notice.style.display = 'none';
  }
}

scrollContainer.addEventListener('wheel', panzoom.zoomWithWheel);
window.addEventListener('resize', checkOrientation);
window.addEventListener('orientationchange', checkOrientation);
document.addEventListener('DOMContentLoaded', checkOrientation);

/* Init */
init();
