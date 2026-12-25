const $ = (s) => document.querySelector(s);
let pilihan;

TEMAN.forEach((t, i) => {
  const btn = document.createElement('button');
  btn.className = 'name';
  btn.textContent = t.nama;
  btn.addEventListener('click', () => {
    pilihan = i;
    $('#who').textContent = t.nama;
    $('#form').reset();
    $('#error').textContent = '';
    $('#box').showModal();
  });
  $('#list').appendChild(btn);
});

$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  if ($('#pass').value === TEMAN[pilihan].sandi) {
    sessionStorage.setItem('buka', pilihan);
    location.href = 'surat.html?id=' + pilihan;
  } else {
    $('#error').textContent = 'Sandinya salah, coba lagi.';
    $('#pass').select();
  }
});

$('#cancel').addEventListener('click', () => $('#box').close());
