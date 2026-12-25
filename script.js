const $ = (s) => document.querySelector(s);
const message = $('#message');
let timer;
let fullText = '';

// Ambil data teman, hanya kalau sandinya sudah benar
const id = Number(new URLSearchParams(location.search).get('id'));
const teman = TEMAN[id];
if (!teman || sessionStorage.getItem('buka') !== String(id)) {
  location.replace('index.html');
} else {
  document.title = 'Surat untuk ' + teman.nama;
  $('#from').textContent = teman.nama;
  $('#love').textContent = TTD;
  message.textContent = 'Hai ' + teman.nama + ',\n\n' + teman.pesan;
  const img = $('#preview');
  img.onload = () => { img.hidden = false; $('#hint').hidden = true; };
  img.src = teman.foto;
}

// Efek mengetik
function finishTyping() {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
  message.textContent = fullText;
}

function typeLetter() {
  finishTyping();
  fullText = message.textContent;
  message.style.minHeight = message.offsetHeight + 'px';
  message.textContent = '';
  let i = 0;
  timer = setInterval(() => {
    message.textContent = fullText.slice(0, ++i);
    if (i >= fullText.length) finishTyping();
  }, 25);
}

$('#replay').addEventListener('click', typeLetter);

// Hati beterbangan
$('#heart').addEventListener('click', (e) => {
  const box = e.target.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const h = document.createElement('span');
    h.className = 'floating';
    h.textContent = '♥';
    h.style.left = box.left + Math.random() * 100 - 50 + 'px';
    h.style.top = box.top + 'px';
    h.style.fontSize = 14 + Math.random() * 22 + 'px';
    h.style.animationDelay = Math.random() * 0.4 + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2200);
  }
});

typeLetter();
const lagu = $('#lagu');
const tombol = $('#musik');

tombol.addEventListener('click', () => {
  if (lagu.paused) lagu.play();
  else lagu.pause();
});
lagu.addEventListener('play', () => tombol.textContent = '❚❚ Jeda lagu');
lagu.addEventListener('pause', () => tombol.textContent = '▶ Putar lagu');