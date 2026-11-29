const root = document.getElementById('root');
const services = [['كشف', 'Check-up'], ['تنظيف وتلميع', 'Cleaning'], ['حشو', 'Filling'], ['علاج عصب', 'Root canal'], ['تقويم', 'Braces'], ['تبييض', 'Whitening'], ['زراعة', 'Implant'], ['أسنان أطفال', 'Kids']];
const PHONE = '201000000000'; // placeholder number for the demo

function setLang(lang) {
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar]').forEach((el) => (el.textContent = el.dataset[lang]));
  document.querySelectorAll('[data-ph-ar]').forEach((el) => (el.placeholder = el.dataset[lang === 'ar' ? 'phAr' : 'phEn']));
  const sel = document.getElementById('svc'), cur = sel.selectedIndex;
  sel.innerHTML = services.map((s, i) => `<option value="${i}">${s[lang === 'ar' ? 0 : 1]}</option>`).join('');
  sel.selectedIndex = Math.max(cur, 0);
  document.getElementById('lang').textContent = lang === 'ar' ? 'EN' : 'AR';
  document.title = lang === 'ar' ? 'عيادة النيل لطب الأسنان (موقع تجريبي)' : 'Nile Dental Clinic (demo)';
  localStorage.setItem('lang', lang);
}
document.getElementById('lang').addEventListener('click', () => setLang(root.lang === 'ar' ? 'en' : 'ar'));

const dateInput = document.querySelector('[name=date]');
dateInput.min = new Date().toISOString().slice(0, 10);

document.getElementById('bookform').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const lang = root.lang, svc = services[f.service][lang === 'ar' ? 0 : 1];
  const day = new Date(f.date).getDay();
  if (day === 5) { alert(lang === 'ar' ? 'العيادة مقفولة يوم الجمعة، اختار يوم تاني.' : 'The clinic is closed on Fridays, please pick another day.'); return; }
  const text = lang === 'ar'
    ? `أهلاً، أنا ${f.name} (${f.phone}). عايز أحجز ${svc} يوم ${f.date}.`
    : `Hello, I'm ${f.name} (${f.phone}). I'd like to book: ${svc} on ${f.date}.`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
setLang(localStorage.getItem('lang') || 'ar');
