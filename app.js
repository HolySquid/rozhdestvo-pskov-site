// Собирает страницы из content.js. Тексты правьте там, а не здесь.
{
const S = window.SITE, body = document.body;
const base = body.dataset.base || '';          // путь до корня сайта: '' или '../'
const oneFile = 'preview' in body.dataset;      // режим предпросмотра: страницы переключаются через #quest
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const t = s => esc(s).replace(/\s*\(\?\)/g, ' <span class="tbd">уточняется</span>');
const plain = s => esc(String(s).replace(/\s*\(\?\)/g, ''));
const img = (f, alt = '', lazy = true) => `<img src="${base}img/${esc(f)}" alt="${plain(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
const url = p => oneFile ? `#${p || 'home'}` : `${base}${p ? p + '/' : ''}index.html`;
const safe = u => /^https?:\/\//.test(u || '') ? esc(u) : '';
const btn = (link, text, wait, cls = '') => safe(link)
  ? `<a class="btn ${cls}" href="${safe(link)}" target="_blank" rel="noopener">${text}</a>`
  : `<span class="btn off">${wait}</span>`;

// Звезда колядовщиков: знак сайта
const rays = (n, R, r, a = 0) => Array.from({ length: n * 2 }, (_, i) => {
  const k = i % 2 ? r : R, w = Math.PI * i / n + a;
  return `${(50 + k * Math.sin(w)).toFixed(1)},${(50 - k * Math.cos(w)).toFixed(1)}`;
}).join(' ');
const star = `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${rays(8, 49, 24, Math.PI / 8)}" fill="#f6c453"/><polygon points="${rays(8, 48, 27)}" fill="#5b7fd0"/><circle cx="50" cy="50" r="21" fill="#f6c453"/><polygon points="50,33 67,50 50,67 33,50" fill="#b52b27"/></svg>`;

// Рисунки мастер-классов
const box = (bg, inner) => `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${bg}"/>${inner}</svg>`;
const art = {
  'шар': box('#24407f', `<path d="M100 0v44" stroke="#f6c453" stroke-width="3"/><rect x="88" y="40" width="24" height="16" rx="3" fill="#f6c453"/><circle cx="100" cy="112" r="58" fill="#b52b27"/><path d="M43 100q57 26 114 0v24q-57 26-114 0z" fill="#fff"/>${[62, 81, 100, 119, 138].map((x, i) => `<circle cx="${x}" cy="${[118, 123, 125, 123, 118][i]}" r="5" fill="#24407f"/>`).join('')}<path d="M100 64v22M89 69l22 12M111 69l-22 12" stroke="#f6c453" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="148" r="4" fill="#f6c453"/><circle cx="100" cy="153" r="4" fill="#f6c453"/><circle cx="118" cy="148" r="4" fill="#f6c453"/>`),
  'саше': box('#e6ecf8', `<path d="M70 78q-34 44-22 84 52 14 104 0 12-40-22-84z" fill="#8a9fd6"/><path d="M64 38q12 8 18 0t18 0 18 0 18 0l-12 36H76z" fill="#8a9fd6"/><path d="M70 76h60" stroke="#b52b27" stroke-width="8" stroke-linecap="round"/><path d="M100 76q-34-22-30 0t30 0q34-22 30 0t-30 0M98 78l-14 30M102 78l14 30" stroke="#b52b27" stroke-width="5" fill="none" stroke-linecap="round"/><g stroke="#24407f" stroke-width="4" stroke-linecap="round"><path d="M100 152v-34M82 152l8-26M118 152l-8-26"/></g><g fill="#24407f"><circle cx="100" cy="116" r="6"/><circle cx="90" cy="124" r="5"/><circle cx="110" cy="124" r="5"/><circle cx="83" cy="133" r="4"/><circle cx="117" cy="133" r="4"/></g>`),
  'узел': box('#b52b27', `<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M100 52q-13-34 0-38 13 4 0 38"/><path d="M96 88q-52-34-52-6t52 14M104 88q52-34 52-6t-52 14"/>${[-40, -28, -16, -5, 6, 17, 28, 40].map(d => `<path d="M${100 + d * .12} 100Q${100 + d * .5} 130 ${100 + d} 182"/>`).join('')}</g><circle cx="100" cy="64" r="16" fill="#f6c453"/><rect x="87" y="82" width="26" height="20" rx="6" fill="#f6c453"/>`),
  'чеканка': box('#172b5a', `<polygon points="${rays(8, 78, 38).split(' ').map(p => p.split(',').map(v => +v + 50).join(',')).join(' ')}" fill="#f6c453"/><g fill="none" stroke="#a8761a" stroke-width="3">${[0, 45, 90, 135].map(a => `<path d="M100 38V162" transform="rotate(${a} 100 100)"/>`).join('')}</g><circle cx="100" cy="100" r="30" fill="#f6c453" stroke="#a8761a" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${(100 + 21 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(100 + 21 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="2.6" fill="#a8761a"/>`).join('')}<circle cx="100" cy="100" r="8" fill="#a8761a"/>`),
};

const strip = a => a && a.length ? `<div class="strip">${a.map(([f, x]) => img(f, x)).join('')}</div>` : '';
const next = (p, e) => `<nav class="next" aria-label="Другие страницы"><div class="in btns"><a class="btn line" href="${url('')}">На главную</a><a class="btn" href="${url(p)}">${t(e['название'])}, ${t(e['дата'])}</a></div></nav>`;

const G = S['главная'], Q = S['квест'], F = S['фестиваль'], C = S['контакты'];

const header = p => `<header class="top"><a class="logo" href="${url('')}" aria-label="На главную">${star}<span>${t(G['заголовок'])}</span></a>
<nav class="menu" aria-label="Разделы">${[['', 'Главная'], ['quest', 'Квест'], ['festival', 'Фестиваль']].map(([k, n]) => `<a href="${url(k)}"${(k ? p === k : p !== 'quest' && p !== 'festival') ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></header>`;

const footer = p => {
  const tel = C['телефон'], vk = safe(C['вк']);
  return `<footer><div class="in"><div><h2>Есть вопросы?</h2>
<p>${tel ? `<a href="tel:${esc(tel.replace(/[^+\d]/g, ''))}">${esc(tel)}</a>` : 'Телефон <span class="tbd">уточняется</span>'}</p>
<p>${vk ? `<a href="${vk}" target="_blank" rel="noopener">Группа во ВКонтакте</a>` : 'Группа во ВКонтакте <span class="tbd">уточняется</span>'}</p></div>
<div><h2>Организаторы</h2><ul class="orgs">${S['организаторы'].map(([n, l, cap]) => `<li>${l ? img(l, cap ? '' : n) : ''}${!l || cap ? `<span>${t(n)}</span>` : ''}</li>`).join('')}</ul>
${p === 'quest' ? '' : `<h2>Участники и партнёры фестиваля</h2><ul>${S['участники_фестиваля'].map(x => `<li>${t(x)}</li>`).join('')}</ul>`}</div>${S['метрика'] ? '<p class="cookie">Сайт использует cookie и Яндекс Метрику, чтобы считать посещения. Cookie можно отключить в настройках браузера.</p>' : ''}</div></footer>`;
};

const pages = {
  home: () => `<section class="split"><div><h1>${t(G['заголовок'])}</h1><p>${t(G['текст'])}</p></div>${img(G['фото'], 'Колядовщик с рождественской звездой', false)}</section>
<section class="doors">${[[Q, 'quest', 'Как играть'], [F, 'festival', 'Что будет на фестивале']].map(([e, p, m]) =>
    `<a href="${url(p)}"><b>${t(e['дата'])}</b><h2>${t(e['название'])}</h2><span>${t(e['время'])}, ${t(e['место'])}</span><p>${t(e['кратко'])}</p><span class="more">${m}</span></a>`).join('')}</section>
${strip(G['лента'])}
<section class="sec"><div class="in two"><div><h2>${t(G['связка'])}</h2><p>${t(G['связка_текст'])}</p></div>
<ul class="dates">${G['даты'].map(([d, h, x]) => `<li><b>${t(d)}</b><span class="t">${t(h)}</span><p>${t(x)}</p></li>`).join('')}</ul></div></section>`,

  quest: () => `<section class="cover${Q['фото'].endsWith('.svg') ? ' scene' : ''}">${img(Q['фото'], 'Псков, вид на кремль', false)}<div><div class="in"><h1>${t(Q['название'])}</h1>
<div class="when">${t(Q['дата'])}, ${t(Q['время'])}</div><p>${t(Q['лид'])}</p>
<div class="btns">${btn(Q['анкета'], 'Заполнить анкету', 'Анкета скоро откроется')}<a class="btn line" href="#map" data-scroll="map">Карта и адреса</a></div>${Q['автор_фото'] ? `<small>Фото: ${t(Q['автор_фото'])}</small>` : ''}</div></div></section>
<section class="sec"><div class="in"><h2>Как играть</h2><ol class="steps">${Q['шаги'].map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol><div class="tag">${t(Q['хештег'])}</div></div></section>
<div class="pics">${img('vertep-night.webp', 'Вертеп у входа в храм вечером')}${img('vertep-day.webp', 'Вертеп рядом с храмом')}${img('vertep-in.webp', 'Вертеп под ёлкой внутри храма')}</div>
<section class="sec frost" id="map"><div class="in two"><div><h2>Где искать</h2><p>Порядок любой. Если точки на карте не видны, открой ссылку в браузере, а не в приложении.</p>
<div class="btns">${safe(Q['карта']) ? btn(Q['карта'], 'Открыть карту', '') : ''}</div></div>
${Q['храмы'].length ? `<ul class="churches">${Q['храмы'].map(([n, a]) => `<li><b>${t(n)}</b>${t(a)}</li>`).join('')}</ul>`
    : `<div class="empty"><h3>Карта появится ${t(Q['карта_когда'])}</h3><p>Здесь будут все точки и адреса. Загляни накануне квеста.</p></div>`}</div></section>
<section class="sec dark"><div class="in prize"><div class="txt"><h2>Что можно получить</h2>
<div><h3>${t(Q['подарки'])}</h3><p>${t(Q['подарки_текст'])}</p></div>
<div><h3>${t(Q['приз'])}</h3><p>${t(Q['приз_текст'])}</p>${img('jbl.webp', 'Колонка ' + Q['приз']).replace('<img', '<img class="jm"')}</div>
<ul class="more">${(Q['призы_ещё'] || []).map(([n, s, pic]) => `<li>${pic ? img(pic, n + ', ' + s) : ''}<h3>${t(n)}</h3><b>${t(s)}</b></li>`).join('')}</ul>
<p>${t(Q['розыгрыш'])}</p>
<div><p>Анкету принимаем до: <b>${t(Q['анкета_до'])}</b></p><div class="btns">${btn(Q['анкета'], 'Заполнить анкету', 'Анкета скоро откроется')}<a class="btn line" href="${url('festival')}">О фестивале</a></div></div></div>
${img('jbl.webp', 'Колонка ' + Q['приз'])}</div></section>
<section class="sec"><div class="in two"><div><h2>Частые вопросы</h2></div><div>${Q['вопросы'].map(([a, b]) => `<details><summary>${t(a)}</summary><p>${t(b)}</p></details>`).join('')}</div></div></section>
${next('festival', F)}`,

  festival: () => `<section class="split red"><div><h1>${t(F['название'])}</h1><div class="when">${t(F['дата'])}, ${t(F['время'])}<br>${t(F['место'])}</div><p>${t(F['лид'])}</p>
<div class="btns"><a class="btn" href="#program" data-scroll="program">Программа</a><a class="btn line" href="#place" data-scroll="place">Как найти</a></div></div>${img(F['фото'], 'Ансамбль Селиверстовы с гуслями', false)}</section>
<section class="sec"><div class="in"><h2>Четыре мастер-класса</h2><p style="margin-top:16px">${t(F['мастер_классы_кто'])}</p>
<div class="crafts">${F['мастер_классы'].map(([k, n]) => `<div>${art[k] || ''}<h3>${t(n)}</h3></div>`).join('')}</div></div></section>
<section class="sec frost"><div class="in"><h2>Чем ещё заняться</h2><div class="zones">${F['зоны'].map(([a, b]) => `<div><h3>${t(a)}</h3><p>${t(b)}</p></div>`).join('')}</div></div></section>
${strip(F['лента'])}
<section class="sec dark" id="program"><div class="in"><h2>Программа на сцене</h2><ol class="prog">${F['программа'].map(([a, b, n, v, f]) =>
    `<li class="${esc(v)}"><time>${esc(a)}–${esc(b)}</time><h3>${t(n)}</h3>${f ? `<div class="ph">${[].concat(f).map(x => img(x, n)).join('')}</div>` : ''}</li>`).join('')}</ol></div></section>
<section class="place" id="place"><div>${img('fjord-logo.svg', 'Фьорд плаза').replace('<img', '<img class="fl"')}<h2>${t(F['место'])}</h2><p>${F['адрес'] ? t(F['адрес']) : 'адрес <span class="tbd">уточняется</span>'}</p><p>${t(F['дата'])}, ${t(F['время'])}</p></div>${img('fjord.webp', 'Новогодняя ёлка в ТДЦ «Фьорд»')}</section>
${next('quest', Q)}`,
};

const root = document.getElementById('app');
const show = p => { root.innerHTML = header(p) + `<main>${pages[p]()}</main>` + footer(p); };
if (oneFile) {
  const go = () => { const p = location.hash.slice(1); if (pages[p]) { show(p); scrollTo(0, 0); } else if (!root.innerHTML) show('home'); };
  addEventListener('hashchange', go); go();
} else show(body.dataset.page);
root.addEventListener('click', e => {
  const a = e.target.closest('[data-scroll]');
  if (a) { e.preventDefault(); document.getElementById(a.dataset.scroll).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
});

// Яндекс Метрика: работает только на slovo-pskov.ru и только если указан номер
const metrika = String(S['метрика'] || '').replace(/\D/g, '');
if (metrika && /(^|\.)slovo-pskov\.ru$/.test(location.hostname)) {
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const s = document.createElement('script'); s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + metrika; document.head.append(s);
  window.ym(+metrika, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a) return;
    const h = a.getAttribute('href'), goal = h === safe(S['квест']['анкета']) ? 'anketa' : h === safe(S['квест']['карта']) ? 'karta' : h.startsWith('tel:') ? 'phone' : h === safe(S['контакты']['вк']) ? 'vk' : '';
    if (goal) window.ym(+metrika, 'reachGoal', goal);
  });
}
}
