/* ========== MA’LUMOTLAR ========== */
const start = {
  services: [
    { id: 1, cat: 'Soch', name: 'Ayollar soch turmagi', price: 120000, min: 60 },
    { id: 2, cat: 'Soch', name: 'Soch kesish', price: 80000, min: 30 },
    { id: 3, cat: 'Soch', name: 'Soch bo‘yash', price: 300000, min: 120 },
    { id: 4, cat: 'Tirnoq', name: 'Manikyur va gel-lak', price: 150000, min: 90 },
    { id: 5, cat: 'Yuz', name: 'Yuz tozalash', price: 200000, min: 60 },
    { id: 6, cat: 'Makiyaj', name: 'Kelin makiyaji', price: 600000, min: 120 },
    { id: 7, cat: 'Massaj', name: 'Relaks massaj', price: 250000, min: 60 }
  ],
  masters: [
    { id: 1, name: 'Madina', job: 'Soch ustasi', pin: '1111', cats: ['Soch'] },
    { id: 2, name: 'Nilufar', job: 'Tirnoq va makiyaj', pin: '2222', cats: ['Tirnoq', 'Makiyaj'] },
    { id: 3, name: 'Sevara', job: 'Kosmetolog', pin: '3333', cats: ['Yuz', 'Massaj'] }
  ],
  bookings: [],
  reviews: []
};

const load = () => JSON.parse(localStorage.getItem('salon')) || start;
let db = load();

/* ========== YORDAMCHI FUNKSIYALAR ========== */
const save = () => localStorage.setItem('salon', JSON.stringify(db));
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = n => Number(n).toLocaleString('ru-RU') + ' so‘m';
const mins = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const today = () => new Date().toLocaleDateString('en-CA');
const active = b => b.status === 'Yangi' || b.status === 'Tasdiqlandi';
const emoji = c => ({ Soch: '✂️', Tirnoq: '💅', Yuz: '✨', Makiyaj: '💄', Massaj: '🌸' }[c] || '💖');

/* ========== BRON HOLATI VA JADVAL ========== */
function setStatus(id, status) {
  db.bookings.find(b => b.id === id).status = status;
  save();
  render();
}

function table(list) {
  if (!list.length) return '<p>Hozircha bron yo‘q.</p>';
  const rows = [...list]
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .map(b => `<tr>
      <td>${b.date} ${b.time}</td>
      <td>${esc(b.name)}<br>${esc(b.phone)}</td>
      <td>${esc(b.sname)}<br>${money(b.price)}</td>
      <td>${esc(b.mname)}</td>
      <td>${b.status}</td>
      <td>${active(b) ? ['Tasdiqlandi', 'Bajarildi', 'Bekor'].map(s =>
        `<button class="small" onclick="setStatus(${b.id},'${s}')">${s}</button>`).join('') : ''}</td>
    </tr>`).join('');
  return `<table><tr><th>Vaqt</th><th>Mijoz</th><th>Xizmat</th><th>Master</th><th>Holat</th><th>Amal</th></tr>${rows}</table>`;
}

addEventListener('storage', () => { db = load(); render(); });