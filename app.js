/* =====================================================================
   LÓGICA COMÚN de la página de reservas (igual para todos los locales).
   Lee window.LOCAL (local.js) y arma la página. El aspecto lo define
   theme.css: acá solo hay estructura y clases.
   ===================================================================== */
{
const LC = window.LOCAL;
const UI = {
  es: { loc: 'es-AR', nav: ['Equipos', 'El local', 'Ubicación'], book: 'Reservar', reviews: 'opiniones en Google', pick: 'Retiro', days: 'Días', see: 'Ver equipos',
    catsT: '¿Qué querés hacer?', catsS: 'Elegí la actividad y te mostramos lo disponible para tus fechas.', catalogT: 'Equipos disponibles', from: 'por {n} {d}', d1: 'día', dn: 'días',
    add: 'Agregar', left: 'Quedan {n}', none: 'Sin stock', off: 'Disponible de {a} a {b}', alta: 'Temporada alta', media: 'Temporada media', baja: 'Temporada baja', ret: 'Devolución', dates: 'Tus fechas', noDates: 'Elegí las fechas', addDates: 'Elegí fechas para ver el precio final', chooseA: 'Elegí el día de retiro', chooseB: 'Ahora elegí la devolución (ese día también se cuenta)', ok: 'Listo', clear: 'Borrar', fromL: 'Desde', perDay: 'por día', quote: '{n}: {x}', disc: '{p}% off por {n} días o más', discOn: '−{p}% aplicado', altaL: 'Los días con punto son de temporada alta y tienen una tarifa más alta', mixed: 'Cada día se cobra según su temporada',
    height: 'Altura', weight: 'Peso', shoe: 'Calzado', frame: 'Cuadro sugerido', boot: 'Bota sugerida', qty: 'Cantidad', added: 'agregado',
    cart: 'Tu reserva', empty: 'Todavía no agregaste equipos.', rm: 'Quitar', total: 'Total', dep: 'Seña', atp: 'Al retirar', next: 'Continuar', back: 'Volver',
    name: 'Nombre y apellido', country: 'País', resOk: 'Reserva confirmada', resCode: 'Código de reserva', paid: 'Seña pagada', how2: 'Cómo llegar', sentTo: 'Te mandamos el comprobante y todos los detalles a {m}.', bring: 'Al retirar, mostrá este código o decí tu nombre.', mail: 'Mail', mailH: 'Te mandamos la confirmación y el detalle de la reserva.', wa: 'WhatsApp', send: 'Confirmar por WhatsApp', code: 'Código de 4 números', codeH: 'Te lo mandamos por WhatsApp. En esta demo sirve cualquier código.',
    depY: 'Pagás una seña del {p}% con Mercado Pago y el resto al retirar.', depN: 'Reservás sin seña y pagás al retirar. Nos mandás la reserva por WhatsApp y, cuando la confirmamos, te llega el detalle por mail.',
    pay: 'Pagar seña de {x}', conf: 'Confirmar reserva', policy: 'Cancelación sin cargo hasta 48 h antes.', done: '¡Listo, {n}!', doneS: 'Tu reserva está confirmada. Te mandamos el comprobante y el detalle a {m}. Retirás en {a}.', doneP: 'Falta un paso, {n}', doneW: 'Mandanos este mensaje por WhatsApp. Cuando confirmemos la reserva, te llega el detalle a {m}. Te guardamos el equipo {h} h; si no la confirmamos en ese plazo, se cancela sola.', waSend: 'Enviar por WhatsApp', waSave: 'Mandar el resumen por WhatsApp',
    again: 'Seguir mirando', verify: 'Verificar', toPay: 'Pagar la seña', codeTo: 'Te mandamos un código por WhatsApp al {x}.', codeWhy: 'Así sabemos que tu número es real y te podemos avisar cualquier cambio.', mpT: 'Pagá la seña para confirmar', mpS: 'Simulación. En la versión real se abre Mercado Pago para pagar con tarjeta, débito o dinero en cuenta.', mpBtn: 'Pagar con Mercado Pago', mpWait: 'Procesando el pago…', atpP: 'Pagás en el local al retirar', remind: 'Te escribimos 24 h antes para confirmar.', edit: 'Cambiar', waHi: '¡Hola! Te escribo desde la web de reservas.', revT: 'Lo que dicen de nosotros', revAll: 'Ver las {n} opiniones en Google', trFrom: { en: 'Traducido del inglés', pt: 'Traducido del portugués' }, bandaT: 'Reservá en dos minutos', bandaS: 'Elegís fechas, confirmás con tu WhatsApp y retirás con todo preparado.', how: 'Cómo llegar', write: 'Escribinos',
    sample: 'Demo: precios, stock y fotos de ejemplo.', powered: 'Reservas con ReservasMontana', items: 'equipos', item1: 'equipo', seeCart: 'Ver reserva',
    msg: '¡Hola {l}! Soy {n} y reservé por la web.\nCódigo: {c}\nRetiro: {d}\nDevolución: {r}\n{i}\n{p}' },
  en: { loc: 'en-US', nav: ['Rentals', 'The shop', 'Location'], book: 'Book now', reviews: 'Google reviews', pick: 'Pick-up', days: 'Days', see: 'See gear',
    catsT: 'What are you up for?', catsS: 'Choose an activity and we\'ll show what\'s available for your dates.', catalogT: 'Available gear', from: 'for {n} {d}', d1: 'day', dn: 'days',
    add: 'Add', left: '{n} left', none: 'Sold out', off: 'Available {a} to {b}', alta: 'High season', media: 'Mid season', baja: 'Low season', ret: 'Return', dates: 'Your dates', noDates: 'Choose dates', addDates: 'Choose dates to see the final price', chooseA: 'Choose your pick-up day', chooseB: 'Now choose your return day (it counts as a rental day)', ok: 'Done', clear: 'Clear', fromL: 'From', perDay: 'per day', quote: '{n}: {x}', disc: '{p}% off for {n}+ days', discOn: '−{p}% applied', altaL: 'Days with a dot are high season and cost more', mixed: 'Each day is priced by its season', fx: 'Prices in US dollars are approximate. You pay in Argentine pesos at the day\'s exchange rate, so the final amount may vary slightly.', fxS: 'Charged in pesos',
    height: 'Height', weight: 'Weight', shoe: 'Shoe size', frame: 'Suggested frame', boot: 'Suggested boot', qty: 'Quantity', added: 'added',
    cart: 'Your booking', empty: 'You haven\'t added any gear yet.', rm: 'Remove', total: 'Total', dep: 'Deposit', atp: 'At pick-up', next: 'Continue', back: 'Back',
    name: 'Full name', country: 'Country', resOk: 'Booking confirmed', resCode: 'Booking code', paid: 'Deposit paid', how2: 'Directions', sentTo: 'We sent the receipt and all the details to {m}.', bring: 'At pick-up, show this code or give your name.', mail: 'Email', mailH: 'We\'ll send your confirmation and booking details here.', wa: 'WhatsApp', send: 'Confirm on WhatsApp', code: '4-digit code', codeH: 'We send it on WhatsApp. In this demo any code works.',
    depY: 'You pay a {p}% deposit with Mercado Pago and the rest at pick-up.', depN: 'Book with no deposit and pay at pick-up. You send us the booking on WhatsApp and, once we confirm it, the details arrive by email.',
    pay: 'Pay {x} deposit', conf: 'Confirm booking', policy: 'Free cancellation up to 48 h before.', done: 'All set, {n}!', doneS: 'Your booking is confirmed. We sent the receipt and details to {m}. Pick-up at {a}.', doneP: 'One last step, {n}', doneW: 'Send us this message on WhatsApp. Once we confirm your booking, the details arrive at {m}. We hold the gear for {h} h; if it isn\'t confirmed by then, it\'s cancelled automatically.', waSend: 'Send on WhatsApp', waSave: 'Send the summary on WhatsApp',
    again: 'Keep browsing', verify: 'Verify', toPay: 'Pay deposit', codeTo: 'We sent a code on WhatsApp to {x}.', codeWhy: 'This lets us know your number is real so we can reach you if anything changes.', mpT: 'Pay the deposit to confirm', mpS: 'Simulation. In the real version Mercado Pago opens so you can pay by card or account balance.', mpBtn: 'Pay with Mercado Pago', mpWait: 'Processing payment…', atpP: 'You pay at the shop on pick-up', remind: 'We\'ll message you 24 h before to confirm.', edit: 'Change', waHi: 'Hi! I\'m writing from your booking website.', revT: 'What our customers say', revAll: 'See all {n} Google reviews', trFrom: { es: 'Translated from Spanish', pt: 'Translated from Portuguese' }, bandaT: 'Book in two minutes', bandaS: 'Pick dates, confirm with WhatsApp and collect your gear ready to go.', how: 'Directions', write: 'Message us',
    sample: 'Demo: sample prices, stock and photos.', powered: 'Bookings by ReservasMontana', items: 'items', item1: 'item', seeCart: 'Review booking',
    msg: 'Hi {l}! I\'m {n} and I booked on your website.\nCode: {c}\nPick-up: {d}\nReturn: {r}\n{i}\n{p}' },
  pt: { loc: 'pt-BR', nav: ['Equipamentos', 'A loja', 'Localização'], book: 'Reservar', reviews: 'avaliações no Google', pick: 'Retirada', days: 'Dias', see: 'Ver equipamentos',
    catsT: 'O que você quer fazer?', catsS: 'Escolha a atividade e mostramos o que está disponível nas suas datas.', catalogT: 'Equipamentos disponíveis', from: 'por {n} {d}', d1: 'dia', dn: 'dias',
    add: 'Adicionar', left: 'Restam {n}', none: 'Esgotado', off: 'Disponível de {a} a {b}', alta: 'Alta temporada', media: 'Média temporada', baja: 'Baixa temporada', ret: 'Devolução', dates: 'Suas datas', noDates: 'Escolha as datas', addDates: 'Escolha as datas para ver o preço final', chooseA: 'Escolha o dia de retirada', chooseB: 'Agora escolha a devolução (esse dia também conta)', ok: 'Pronto', clear: 'Limpar', fromL: 'A partir de', perDay: 'por dia', quote: '{n}: {x}', disc: '{p}% off para {n}+ dias', discOn: '−{p}% aplicado', altaL: 'Os dias com ponto são de alta temporada e têm tarifa mais alta', mixed: 'Cada dia é cobrado pela sua temporada', fx: 'Os preços em dólares são aproximados. O pagamento é em pesos argentinos pela cotação do dia, então o valor final pode variar um pouco.', fxS: 'Cobrado em pesos',
    height: 'Altura', weight: 'Peso', shoe: 'Calçado', frame: 'Quadro sugerido', boot: 'Bota sugerida', qty: 'Quantidade', added: 'adicionado',
    cart: 'Sua reserva', empty: 'Você ainda não adicionou equipamentos.', rm: 'Remover', total: 'Total', dep: 'Sinal', atp: 'Na retirada', next: 'Continuar', back: 'Voltar',
    name: 'Nome completo', country: 'País', resOk: 'Reserva confirmada', resCode: 'Código da reserva', paid: 'Sinal pago', how2: 'Como chegar', sentTo: 'Enviamos o comprovante e todos os detalhes para {m}.', bring: 'Na retirada, mostre este código ou diga seu nome.', mail: 'E-mail', mailH: 'Enviamos a confirmação e os detalhes da reserva.', wa: 'WhatsApp', send: 'Confirmar pelo WhatsApp', code: 'Código de 4 números', codeH: 'Enviamos pelo WhatsApp. Nesta demo qualquer código serve.',
    depY: 'Você paga um sinal de {p}% pelo Mercado Pago e o resto na retirada.', depN: 'Reserve sem sinal e pague na retirada. Você nos manda a reserva pelo WhatsApp e, quando confirmarmos, os detalhes chegam por e-mail.',
    pay: 'Pagar sinal de {x}', conf: 'Confirmar reserva', policy: 'Cancelamento grátis até 48 h antes.', done: 'Pronto, {n}!', doneS: 'Sua reserva está confirmada. Enviamos o comprovante e os detalhes para {m}. Retirada em {a}.', doneP: 'Falta um passo, {n}', doneW: 'Mande esta mensagem pelo WhatsApp. Quando confirmarmos a reserva, os detalhes chegam em {m}. Guardamos o equipamento por {h} h; se não for confirmada nesse prazo, é cancelada automaticamente.', waSend: 'Enviar pelo WhatsApp', waSave: 'Enviar o resumo pelo WhatsApp',
    again: 'Continuar vendo', verify: 'Verificar', toPay: 'Pagar o sinal', codeTo: 'Enviamos um código pelo WhatsApp para {x}.', codeWhy: 'Assim sabemos que seu número é real e podemos avisar qualquer mudança.', mpT: 'Pague o sinal para confirmar', mpS: 'Simulação. Na versão real abre o Mercado Pago para pagar com cartão ou saldo.', mpBtn: 'Pagar com Mercado Pago', mpWait: 'Processando o pagamento…', atpP: 'Você paga na loja na retirada', remind: 'Mandamos mensagem 24 h antes para confirmar.', edit: 'Alterar', waHi: 'Olá! Estou escrevendo pelo site de reservas.', revT: 'O que dizem de nós', revAll: 'Ver as {n} avaliações no Google', trFrom: { es: 'Traduzido do espanhol', en: 'Traduzido do inglês' }, bandaT: 'Reserve em dois minutos', bandaS: 'Escolha as datas, confirme pelo WhatsApp e retire tudo pronto.', how: 'Como chegar', write: 'Fale conosco',
    sample: 'Demo: preços, estoque e fotos de exemplo.', powered: 'Reservas com ReservasMontana', items: 'itens', item1: 'item', seeCart: 'Ver reserva',
    msg: 'Olá {l}! Sou {n} e reservei pelo site.\nCódigo: {c}\nRetirada: {d}\nDevolução: {r}\n{i}\n{p}' }
};
const REGION_CC = { AR: '+54', BR: '+55', CL: '+56', UY: '+598', US: '+1', GB: '+44', ES: '+34', DE: '+49' };
// País del WhatsApp: se adivina por la región configurada en el celular (es-CL, pt-BR…). Si no hay región, no se elige ninguno.
const guessCC = () => { for (const l of navigator.languages || [navigator.language]) { const r = (l.split('-')[1] || '').toUpperCase(); if (REGION_CC[r]) return REGION_CC[r]; } return ''; };
const COUNTRIES = [['+54', 'AR'], ['+55', 'BR'], ['+56', 'CL'], ['+598', 'UY'], ['+1', 'US'], ['+44', 'UK'], ['+34', 'ES'], ['+49', 'DE']];

const D0 = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); return x; };
const addD = (d, n) => D0(new Date(d.getTime() + n * 864e5));
const TODAY = D0(new Date());
let L = 'es', cat = LC.categorias[0].id, start = null, end = null, pendingAdd = null, cart = [], step = 'cart', cc = guessCC(), who = '', mail = '', done = null;
let dp = { a: null, b: null, view: null, hov: null };
const has = () => !!(start && end);
const nDays = () => has() ? Math.round((end - start) / 864e5) + 1 : 0;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const t = (k, o = {}) => String(UI[L][k]).replace(/\{(\w)\}/g, (_, x) => o[x] ?? '');
const tx = k => LC.textos[L][k];
const waLink = () => `https://wa.me/${LC.contacto.whatsappIntl}?text=${encodeURIComponent(t('waHi'))}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = () => !!(LC.dolar && LC.dolar.idiomas.includes(L));
const ars = v => new Intl.NumberFormat(UI[L].loc, { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(v);
const money = v => usd() ? '≈ ' + new Intl.NumberFormat(UI[L].loc, { style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 0 }).format(Math.max(1, Math.round(v / LC.dolar.cotizacion))).replace('USD', 'US$').replace(/\s+/g, ' ') : ars(v);
const both = v => usd() ? `${money(v)} (${ars(v)})` : money(v);
const fd = (d, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Intl.DateTimeFormat(UI[L].loc, o).format(d);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const seasonOf = d => { const m = d.getMonth(), T = LC.temporadas; return T.alta.meses.includes(m) ? 'alta' : T.media.meses.includes(m) ? 'media' : 'baja'; };
const season = () => seasonOf(start || TODAY);
const discFor = n => LC.descuentos.filter(x => n >= x.desde).reduce((m, x) => x.pct > m ? x.pct : m, 0);
const base = e => { const n = nDays(); let s = 0; for (let i = 0; i < n; i++) s += e.dia * LC.temporadas[seasonOf(addD(start, i))].mult; return s; };
const price = e => Math.round(base(e) * (1 - discFor(nDays()) / 100) / 500) * 500;
const fullPrice = e => Math.round(base(e) / 500) * 500;
const fromPrice = e => Math.round(e.dia * Math.min(...Object.values(LC.temporadas).map(x => x.mult)) / 500) * 500;
const mixedSeasons = () => has() && seasonOf(start) !== seasonOf(addD(start, nDays() - 1));
const repriceCart = () => cart.forEach(c => c.pr = price(LC.equipos.find(e => e.id === c.id)));
const catOf = id => LC.categorias.find(c => c.id === id);
const inSeason = e => { const w = catOf(e.cat).meses; if (!w) return true; const m = (start || TODAY).getMonth(), [a, b] = w; return a <= b ? m >= a && m <= b : m >= a || m <= b; };
const used = id => cart.filter(c => c.id === id).reduce((s, c) => s + c.q, 0);
const avail = e => { let h = 0; for (const ch of e.id + iso(start || TODAY)) h = (h * 31 + ch.charCodeAt(0)) % 97; return Math.max(0, e.stock - (h % 4) - used(e.id)); };
const total = () => cart.reduce((s, c) => s + c.q * c.pr, 0);
const count = () => cart.reduce((s, c) => s + c.q, 0);
const needDep = () => LC.sena.regla === 'todos' || (LC.sena.regla === 'argentinos' && cc === '+54');
const deposit = () => needDep() ? Math.round(total() * LC.sena.porcentaje / 100 / 100) * 100 : 0;
const dLabel = (n = nDays()) => `${n} ${n > 1 ? t('dn') : t('d1')}`;
const winTxt = c => { const y = (start || TODAY).getFullYear(), [a, b] = c.meses, o = { day: 'numeric', month: 'long' }; return t('off', { a: fd(new Date(y, a, 1), o), b: fd(new Date(y, b + 1, 0), o) }); };

const ICON = {
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.5.4.1.1.1.7-.1 1.3z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};

const dateField = () => `<button type="button" class="datefield${has() ? '' : ' empty'}" data-dp aria-label="${t('dates')}">${ICON.cal}<span class="df-part"><small>${t('pick')}</small><b>${has() ? fd(start) : '—'}</b></span><span class="df-arrow">${ICON.r}</span><span class="df-part"><small>${t('ret')}</small><b>${has() ? fd(end) : '—'}</b></span><span class="df-n">${has() ? dLabel() : t('noDates')}</span></button>`;

const S = {
  hero: () => `<section class="hero" id="inicio"><img class="hero-img" src="${LC.fotos.hero}" alt=""><div class="hero-shade"></div>
    <div class="hero-in"><div class="hero-copy"><a class="rating" href="${LC.contacto.mapa}" target="_blank" rel="noopener"><span class="stars">${ICON.star.repeat(5)}</span><b>${LC.google.nota}</b> · ${LC.google.opiniones} ${t('reviews')}</a>
    <h1>${tx('heroTitulo')}</h1><p>${tx('heroBajada')}</p></div>
    <form class="booker" id="booker"><div class="f"><label>${t('dates')}</label>${dateField()}</div>
    <button class="btn btn-pri" type="submit">${t('see')} ${ICON.arrow}</button></form></div></section>`,
  categorias: () => `<section class="sec cats" id="actividades"><div class="sec-head"><h2>${t('catsT')}</h2><p>${t('catsS')}</p></div>
    <div class="cat-grid">${LC.categorias.map(c => `<a class="cat-card" href="#equipos" data-cat="${c.id}"><img src="${c.img}" alt="" loading="lazy"><span class="cat-shade"></span><span class="cat-txt"><b>${c.n[L]}</b><small>${c.t[L]}</small></span></a>`).join('')}</div></section>`,
  catalogo: () => `<section class="sec catalog" id="equipos"><div class="sec-head row"><h2>${t('catalogT')}</h2>
    <div class="when">${dateField()}</div></div>
    <p class="season-line">${has() ? `<span class="pill">${t(season())}</span>` : `<span class="pill">${t('addDates')}</span>`}</p>${usd() ? `<p class="fx-note">${t('fx')}</p>` : ''}
    <div class="tabs" role="tablist">${LC.categorias.map(c => `<button role="tab" data-tab="${c.id}" aria-selected="${c.id === cat}">${c.n[L]}</button>`).join('')}</div>
    <div class="prod-grid">${LC.equipos.filter(e => e.cat === cat).map(prod).join('')}</div></section>`,
  porque: () => `<section class="sec why" id="local"><figure class="why-img"><img src="${LC.fotos.porque}" alt="" loading="lazy"></figure><div class="why-txt"><h2>${tx('porqueTitulo')}</h2>
    <ol class="why-list">${tx('porque').map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div></section>`,
  resenas: () => {
    if (!LC.resenas) return '';
    // Primero las reseñas escritas en el idioma de la página (un brasileño ve primero a otro brasileño).
    const list = [...LC.resenas].sort((a, b) => ((b.idioma || 'es') === L) - ((a.idioma || 'es') === L)).slice(0, LC.resenasVisibles || 4);
    return `<section class="sec reviews"><div class="rev-head"><h2>${t('revT')}</h2>
    <a class="rev-all" href="${LC.contacto.mapa}" target="_blank" rel="noopener">${t('revAll', { n: LC.google.opiniones })} ${ICON.arrow}</a></div>
    <div class="rev-grid">${list.map(r => { const [y, m] = r.fecha.split('-').map(Number), when = m ? fd(new Date(y, m - 1, 1), { month: 'short', year: 'numeric' }) : y, src = r.idioma || 'es', tr = src !== L && UI[L].trFrom[src];
      return `<figure class="rev"><span class="stars">${ICON.star.repeat(5)}</span><blockquote>${r[L] || r[src]}</blockquote>${tr ? `<small class="rev-tr">${tr}</small>` : ''}
      <figcaption><span class="rev-av" aria-hidden="true">${r.autor[0]}</span><span><b>${r.autor}${r.pais ? ` <span class="rev-flag" role="img" aria-label="${r.pais.n[L]}">${r.pais.f}</span>` : ''}</b><small>${r.equipo[L]} · ${when}</small></span></figcaption></figure>`; }).join('')}</div></section>`;
  },
  banda: () => `<section class="band"><img src="${LC.fotos.banda}" alt="" loading="lazy"><div class="band-in"><h2>${t('bandaT')}</h2><p>${t('bandaS')}</p><a class="btn btn-pri" href="#equipos">${t('book')} ${ICON.arrow}</a></div></section>`,
  ubicacion: () => `<section class="sec loc" id="ubicacion"><div class="loc-card"><h2>${tx('ubicacionTitulo')}</h2><p>${tx('ubicacionBajada')}</p>
    <p class="loc-line">${ICON.pin}<span>${LC.contacto.direccion}</span></p><p class="loc-line">${ICON.wa}<a href="${waLink()}" target="_blank" rel="noopener">${LC.contacto.whatsapp}</a></p>
    <div class="loc-btns"><a class="btn btn-pri" href="${LC.contacto.mapa}" target="_blank" rel="noopener">${t('how')}</a><a class="btn btn-ghost" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} ${t('write')}</a></div></div>
    <figure class="loc-img"><img src="${LC.fotos.ubicacion}" alt="" loading="lazy"></figure></section>`
};

function prod(e) {
  const ok = inSeason(e), a = avail(e);
  return `<article class="prod${ok && a ? ' is-on' : ' is-off'}"${ok && a ? ` data-card="${e.id}"` : ''}><figure><img src="${e.img}" alt="" loading="lazy">${ok && a && a <= 3 ? `<span class="badge">${t('left', { n: a })}</span>` : ''}</figure>
  <div class="prod-body"><h3>${e.n[L]}</h3><p>${e.d[L]}</p><div class="prod-ft">${!ok ? '' : has() ? `<div class="price">${discFor(nDays()) ? `<s>${money(fullPrice(e))}</s>` : ''}<b>${money(price(e))}</b><small>${dLabel()}</small></div>` : `<div class="price"><small>${t('fromL')}</small><b>${money(fromPrice(e))}</b><small>${t('perDay')}</small></div>`}
  ${!ok ? `<span class="note">${winTxt(catOf(e.cat))}</span>` : a ? `<button class="btn btn-pri btn-sm" data-add="${e.id}">${t('add')}</button>` : `<span class="note">${t('none')}</span>`}</div></div></article>`;
}

function shell() {
  document.body.innerHTML = `<header class="nav" id="nav"><div class="nav-in"><a class="brand" href="#inicio">${LC.logo}</a>
  <nav class="links">${['equipos', 'local', 'ubicacion'].map((h, i) => `<a href="#${h}">${UI[L].nav[i]}</a>`).join('')}</nav>
  <div class="nav-r"><div class="langs" role="group">${['es', 'en', 'pt'].map(l => `<button data-lang="${l}" aria-pressed="${l === L}">${l.toUpperCase()}</button>`).join('')}</div>
  <button class="cart-btn" id="cartBtn" aria-label="${t('cart')}">${ICON.bag}<span id="cartN"></span></button></div></div></header>
  <main id="main"></main>
  <footer class="foot"><div class="foot-in"><div class="foot-brand">${LC.logo}</div><div><b>${LC.nombre}</b><br>${LC.contacto.direccion}<br><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${LC.contacto.whatsapp}</a></div><div class="foot-r"><span>${t('powered')}</span><small>${t('sample')}</small></div></div></footer>
  <div class="cartbar" id="cartbar"><span id="cartbarTxt"></span><button class="btn btn-pri" id="cartbarBtn">${t('seeCart')}</button></div>
  <div class="overlay" id="ov"><div class="sheet" id="sheet" role="dialog" aria-modal="true"></div></div>
  <div class="overlay" id="dpov"><div class="dp" id="dp" role="dialog" aria-modal="true" aria-label="${t('dates')}"></div></div>
  <div class="overlay right" id="dov"><aside class="drawer" id="drawer" role="dialog" aria-modal="true"></aside></div>`;
  document.documentElement.lang = UI[L].loc;
}

function render(keepScroll) {
  const y = scrollY; shell();
  $('#main').innerHTML = LC.secciones.map(s => S[s]()).join('');
  bind(); cartUI(); if (keepScroll) scrollTo(0, y);
}
function refreshCatalog() { const sec = $('#equipos'); if (!sec) return; sec.outerHTML = S.catalogo(); bind(); cartUI(); }

function bind() {
  $$('[data-lang]').forEach(b => b.onclick = () => { L = b.dataset.lang; render(true); });
  $$('[data-dp]').forEach(b => b.onclick = openPicker);
  $('#dpov').onclick = e => { if (e.target.id === 'dpov') { pendingAdd = null; close('#dpov'); } };
  const bk = $('#booker'); if (bk) bk.onsubmit = e => { e.preventDefault(); if (!has()) { openPicker(); return; } $('#equipos').scrollIntoView({ behavior: 'smooth' }); };
  $$('[data-cat]').forEach(a => a.onclick = () => { cat = a.dataset.cat; refreshCatalog(); });
  $$('[data-tab]').forEach(b => b.onclick = () => { cat = b.dataset.tab; refreshCatalog(); });
  $$('[data-card]').forEach(b => b.onclick = () => { const e = LC.equipos.find(x => x.id === b.dataset.card); if (!has()) { pendingAdd = e.id; openPicker(); return; } sizeSheet(e); });
  $('#cartBtn').onclick = $('#cartbarBtn').onclick = () => openDrawer('cart');
  $('#ov').onclick = e => { if (e.target.id === 'ov') close('#ov'); };
  $('#dov').onclick = e => { if (e.target.id === 'dov') close('#dov'); };
  const nav = $('#nav'); const onS = () => nav.classList.toggle('solid', scrollY > 40); onS(); window.onscroll = onS;
}
const close = s => $(s).classList.remove('on');
document.addEventListener('keydown', e => { if (e.key === 'Escape') { close('#ov'); close('#dov'); close('#dpov'); } });

function cartUI() {
  const n = count(); $('#cartN').textContent = n || ''; $('#cartBtn').classList.toggle('has', n > 0);
  $('#cartbar').classList.toggle('on', n > 0); $('#cartbarTxt').innerHTML = `<b>${n} ${n === 1 ? t('item1') : t('items')}</b> · ${money(total())}`;
}

function sizeSheet(e) {
  const imp = L === 'en', sys = L === 'pt' ? 'BR' : L === 'en' ? 'US' : 'AR', max = avail(e); let q = 1;
  const unit = (id, v, opts, sel) => `<div class="unit"><input id="${id}" type="number" inputmode="decimal" value="${v}"><select id="${id}-u">${opts.map(o => `<option ${o === sel ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`;
  $('#sheet').innerHTML = `<button class="x" data-close aria-label="Cerrar">${ICON.x}</button><figure class="sheet-img"><img src="${e.img}" alt=""></figure><div class="sheet-body">
  <h3>${e.n[L]}</h3><p class="muted">${fd(start)} → ${fd(end)} · ${dLabel()}</p>
  ${e.talle ? `<div class="grid2"><div class="f"><label for="h">${t('height')}</label>${unit('h', imp ? 68 : 172, ['cm', 'in'], imp ? 'in' : 'cm')}</div>
  ${e.talle === 'bota' ? `<div class="f"><label for="w">${t('weight')}</label>${unit('w', imp ? 160 : 72, ['kg', 'lb'], imp ? 'lb' : 'kg')}</div><div class="f"><label for="s">${t('shoe')}</label>${unit('s', { AR: 41, BR: 40, US: 9 }[sys], ['AR', 'BR', 'US', 'EU'], sys)}</div>` : ''}</div>
  <p class="rec" id="rec"></p>` : ''}
  <div class="sheet-ft"><div class="qty"><button type="button" id="qm" aria-label="-">−</button><output id="qv">1</output><button type="button" id="qp" aria-label="+">+</button></div>
  <button class="btn btn-pri" id="addOk"></button></div></div>`;
  const rec = () => {
    let o = null;
    if (e.talle) { let h = +$('#h').value; if ($('#h-u').value === 'in') h *= 2.54;
      if (e.talle === 'bici') o = { k: 'frame', v: h < 150 ? 'XS' : h < 165 ? 'S' : h < 178 ? 'M' : h < 190 ? 'L' : 'XL' };
      else { const v = +$('#s').value, u = $('#s-u').value, eu = u === 'AR' ? v + 1 : u === 'BR' ? v + 2 : u === 'US' ? v + 33 : v; o = { k: 'boot', v: `${(eu / 1.5 - 1.5).toFixed(1)} cm · EU ${eu}` }; }
      $('#rec').innerHTML = `${t(o.k)} <b>${o.v}</b>`; }
    $('#qv').textContent = q; $('#addOk').textContent = `${t('add')} · ${money(price(e) * q)}`; return o;
  };
  $$('#sheet input,#sheet select').forEach(i => i.oninput = rec);
  $('#qm').onclick = () => { q = Math.max(1, q - 1); rec(); }; $('#qp').onclick = () => { q = Math.min(max, q + 1); rec(); };
  $('#sheet [data-close]').onclick = () => close('#ov');
  $('#addOk').onclick = () => { cart.push({ id: e.id, q, pr: price(e), note: rec() }); close('#ov'); refreshCatalog(); toast(`${e.n[L]} · ${t('added')}`); };
  rec(); $('#ov').classList.add('on');
}

function toast(m) { let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); } el.textContent = m; el.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => el.classList.remove('on'), 2200); }

function openDrawer(s) { step = s; drawer(); $('#dov').classList.add('on'); }
function finish() {
  const name = who.trim().split(' ')[0], code = 'AQ-' + (1000 + Math.floor(Math.random() * 9000));
  const paid = needDep(), pay = paid ? `${t('dep')}: ${both(deposit())} ✓ · ${t('atp')}: ${both(total() - deposit())}` : `${t('atp')}: ${both(total())}`;
  const items = cart.map(c => `${c.q} × ${LC.equipos.find(x => x.id === c.id).n[L]}`).join('\n');
  done = { name, code, paid, mail, items: cart.map(c => ({ ...c })), tot: total(), dep: deposit(), a: start, b: end, n: nDays(), msg: t('msg', { n: name, l: LC.nombre.split(' ')[0], c: code, d: fd(start, { weekday: 'long', day: 'numeric', month: 'long' }), r: fd(end, { weekday: 'long', day: 'numeric', month: 'long' }), a: LC.contacto.direccion.split(',')[0], i: items, p: pay }) };
  cart = []; step = 'done'; drawer(); refreshCatalog();
}
function drawer() {
  const D = $('#drawer'), lines = cart.map((c, i) => { const e = LC.equipos.find(x => x.id === c.id); return `<li class="line"><img src="${e.img}" alt=""><div><b>${c.q} × ${e.n[L]}</b><small>${c.note ? esc(t(c.note.k) + ' ' + c.note.v) : dLabel()}</small></div><span class="amt">${money(c.q * c.pr)}</span>${step === 'cart' ? `<button class="link" data-rm="${i}">${t('rm')}</button>` : ''}</li>`; }).join('');
  const inCart = step === 'cart', sum = `<div class="sum"><div><span>${t('total')}</span><b>${money(total())}</b></div>${needDep() && !inCart ? `<div><span>${t('dep')} ${LC.sena.porcentaje}%</span><span>${money(deposit())}</span></div><div><span>${t('atp')}</span><span>${money(total() - deposit())}</span></div>` : ''}${usd() ? `${inCart || !cc ? '' : `<div class="fx"><span>${needDep() ? t('fxS') : t('atpP')}</span><span>${ars(total())}</span></div>`}<p class="fx-note">${t('fx')}</p>` : !needDep() && !inCart && cc ? `<div class="fx"><span>${t('atpP')}</span><span>${money(total())}</span></div>` : ''}</div>`;
  const head = `<div class="dr-head"><h3>${step === 'done' ? t(done.paid ? 'done' : 'doneP', { n: esc(done.name) }) : t('cart')}</h3><button class="x" data-close aria-label="Cerrar">${ICON.x}</button></div>`;
  const when = `<p class="muted">${t('pick')} <b>${fd(start)}</b> → ${t('ret')} <b>${fd(end)}</b> · ${dLabel()}</p>`;
  if (step === 'done') {
    const href = `https://wa.me/${LC.contacto.whatsappIntl}?text=${encodeURIComponent(done.msg)}`, m = `<b>${esc(done.mail)}</b>`;
    if (done.paid) {
      const long = { weekday: 'long', day: 'numeric', month: 'long' }, addr = esc(LC.contacto.direccion.split(',')[0]);
      D.innerHTML = `${head}<div class="dr-body ok-body">
      <div class="ok-hero"><span class="ok-check">${ICON.check}</span><b>${t('resOk')}</b></div>
      <article class="ticket">
        <header><small>${t('resCode')}</small><b>${done.code}</b></header>
        <div class="tk-dates"><div><small>${t('pick')}</small><b>${fd(done.a, long)}</b><span>${ICON.pin}${addr}</span></div><div><small>${t('ret')}</small><b>${fd(done.b, long)}</b><span>${dLabel(done.n)}</span></div></div>
        <ul class="tk-items">${done.items.map(c => { const e = LC.equipos.find(x => x.id === c.id); return `<li><img src="${e.img}" alt=""><span><b>${c.q} × ${e.n[L]}</b>${c.note ? `<small>${esc(t(c.note.k) + ' ' + c.note.v)}</small>` : ''}</span></li>`; }).join('')}</ul>
        <div class="tk-pay"><div class="tk-paid"><span>${ICON.check}${t('paid')}</span><b>${usd() ? ars(done.dep) : money(done.dep)}</b></div><div><span>${t('atp')}</span><b>${money(done.tot - done.dep)}</b></div></div>
        <footer>${t('bring')}</footer>
      </article>
      <p class="ok-mail">${t('sentTo', { m })}</p></div>
      <div class="dr-ft"><a class="btn btn-ghost" href="${LC.contacto.mapa}" target="_blank" rel="noopener">${ICON.pin} ${t('how2')}</a><button class="btn btn-pri" data-close>${t('again')}</button></div>`;
    } else {
      D.innerHTML = `${head}<div class="dr-body"><span class="code">${done.code}</span><p>${t('doneW', { m, h: LC.confirmacionHoras || 12 })}</p><div class="wa-bubble out" id="waB"></div></div>
      <div class="dr-ft"><a class="btn btn-wa btn-block" href="${href}" target="_blank" rel="noopener">${ICON.wa} ${t('waSend')}</a></div>`;
      $('#waB').textContent = done.msg;
    }
  } else if (!cart.length) {
    D.innerHTML = `${head}<div class="dr-body"><p class="muted">${t('empty')}</p></div>`;
  } else if (step === 'cart') {
    D.innerHTML = `${head}<div class="dr-body">${when}<ul class="lines">${lines}</ul>${sum}</div><div class="dr-ft"><button class="btn btn-pri btn-block" id="go">${t('next')} ${ICON.arrow}</button></div>`;
    $('#go').onclick = () => { step = 'data'; drawer(); };
  } else if (step === 'data') {
    D.innerHTML = `${head}<form class="dr-body" id="frm">${when}<ul class="lines compact">${lines}</ul>${sum}
    <div class="f"><label for="nm">${t('name')}</label><input id="nm" autocomplete="name" required value="${esc(who)}"></div>
    <div class="f"><label for="ml">${t('mail')}</label><input id="ml" type="email" autocomplete="email" inputmode="email" required value="${esc(mail)}"><small class="muted">${t('mailH')}</small></div>
    <div class="f"><label for="ph">${t('wa')}</label><div class="phone"><select id="cc" required aria-label="${t('country')}"><option value="" disabled ${cc ? '' : 'selected'}>${t('country')}</option>${COUNTRIES.map(([c, k]) => `<option value="${c}" ${c === cc ? 'selected' : ''}>${k} ${c}</option>`).join('')}</select><input id="ph" type="tel" inputmode="tel" required autocomplete="tel-national"></div></div>
    <div class="callout">${!cc ? '' : needDep() ? t('depY', { p: LC.sena.porcentaje }) : t('depN')}<small>${t('policy')}</small></div>
    <div class="dr-ft"><button type="button" class="btn btn-ghost" id="bk">${t('back')}</button><button class="btn btn-pri" id="go">${!cc ? t('next') : needDep() ? t('toPay') : `${ICON.wa} ${t('send')}`}</button></div></form>`;
    $('#ph').value = sessionStorage.ph || '';
    const keep = () => { who = $('#nm').value; mail = $('#ml').value.trim(); try { sessionStorage.ph = $('#ph').value; } catch (e) {} };
    $('#cc').onchange = e => { cc = e.target.value; keep(); drawer(); };
    $('#bk').onclick = () => { keep(); step = 'cart'; drawer(); };
    $('#frm').onsubmit = ev => { ev.preventDefault(); keep(); if (needDep()) { step = 'pay'; drawer(); } else finish(); };
  } else if (step === 'pay') {
    D.innerHTML = `${head}<div class="dr-body">${when}${sum}
    <div class="mp"><div class="mp-h"><b>${t('mpT')}</b><span>${usd() ? ars(deposit()) : money(deposit())}</span></div><p>${t('mpS')}</p>
    <button class="btn mp-btn btn-block" id="mpGo">${t('mpBtn', { x: usd() ? ars(deposit()) : money(deposit()) })}</button></div>
    <div class="callout"><small>${t('policy')}</small></div></div>
    <div class="dr-ft"><button type="button" class="btn btn-ghost" id="bk">${t('back')}</button></div>`;
    $('#bk').onclick = () => { step = 'data'; drawer(); };
    $('#mpGo').onclick = () => { const b = $('#mpGo'); b.disabled = true; b.textContent = t('mpWait'); setTimeout(finish, 900); };
  }
  $$('#drawer [data-close]').forEach(b => b.onclick = () => { close('#dov'); if (step === 'done') step = 'cart'; });
  $$('#drawer [data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); drawer(); refreshCatalog(); });
}

/* ---------- Calendario de retiro y devolución ---------- */
function openPicker() { const s0 = start || TODAY; dp = { a: start, b: end, view: new Date(s0.getFullYear(), s0.getMonth(), 1), hov: null }; drawPicker(); $('#dpov').classList.add('on'); if (innerWidth <= 640) $('#dp .is-a')?.scrollIntoView({ block: 'center' }); }
function monthGrid(m0) {
  const y = m0.getFullYear(), m = m0.getMonth(), first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
  const wd = [...Array(7)].map((_, i) => fd(new Date(2024, 0, 1 + i), { weekday: 'narrow' }));
  let cells = wd.map(w => `<span class="dp-wd">${w}</span>`).join('') + '<span></span>'.repeat(first);
  for (let d = 1; d <= n; d++) {
    const dt = D0(new Date(y, m, d)), k = iso(dt), past = dt < TODAY, a = dp.a && iso(dp.a) === k, b = dp.b && iso(dp.b) === k;
    const inR = dp.a && dp.b && dt > dp.a && dt < dp.b;
    const rng = dp.a && dp.b && dp.b > dp.a;
    cells += `<button type="button" class="dp-day${a ? ' is-a' : ''}${b ? ' is-b' : ''}${rng && a ? ' r-a' : ''}${rng && b ? ' r-b' : ''}${inR ? ' in' : ''}${iso(TODAY) === k ? ' today' : ''}${seasonOf(dt) === 'alta' ? ' hi' : ''}" data-d="${k}" ${past ? 'disabled' : ''}>${d}</button>`;
  }
  const title = fd(m0, { month: 'long', year: 'numeric' });
  return `<div class="dp-m"><h4>${title[0].toUpperCase() + title.slice(1)}</h4><div class="dp-grid">${cells}</div></div>`;
}
function drawPicker() {
  const v = dp.view, v2 = new Date(v.getFullYear(), v.getMonth() + 1, 1), n = dp.a && dp.b ? Math.round((dp.b - dp.a) / 864e5) + 1 : 0, pc = n ? discFor(n) : 0;
  const canPrev = v > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
  $('#dp').innerHTML = `<div class="dp-head"><div class="dp-sel"><div class="${dp.a && !dp.b ? '' : 'cur'}"><small>${t('pick')}</small><b>${dp.a ? fd(dp.a) : '—'}</b></div><span>${ICON.r}</span><div class="${dp.a && !dp.b ? 'cur' : ''}"><small>${t('ret')}</small><b>${dp.b ? fd(dp.b) : '—'}</b></div></div>
    <button class="x" data-close aria-label="Cerrar">${ICON.x}</button></div>
    <div class="dp-nav"><button type="button" class="dp-arrow" data-nav="-1" ${canPrev ? '' : 'disabled'} aria-label="Mes anterior">${ICON.l}</button><button type="button" class="dp-arrow" data-nav="1" aria-label="Mes siguiente">${ICON.r}</button></div>
    <div class="dp-months">${monthGrid(v)}${monthGrid(v2)}</div>
    <p class="dp-leg"><i class="hi-dot"></i>${t('altaL')}</p>
    <div class="dp-ft"><div class="dp-sum">${!dp.a ? t('chooseA') : !dp.b ? t('chooseB') : `<b>${dLabel(n)}</b>`}</div>
    <div class="dp-btns"><button type="button" class="btn btn-ghost btn-sm" data-clear>${t('clear')}</button><button type="button" class="btn btn-pri btn-sm" data-ok ${dp.a && dp.b ? '' : 'disabled'}>${pendingAdd ? t('ok') : `${t('see')} ${ICON.arrow}`}</button></div></div>`;
  $$('#dp [data-d]').forEach(b => {
    b.onclick = () => { const d = D0(new Date(b.dataset.d + 'T12:00'));
      if (!dp.a || dp.b) { dp.a = d; dp.b = null; } else if (d < dp.a) dp.a = d; else dp.b = d;
      drawPicker(); };
    b.onmouseenter = () => { if (!dp.a || dp.b) return; const d = new Date(b.dataset.d + 'T12:00');
      $$('#dp [data-d]').forEach(x => { const xd = new Date(x.dataset.d + 'T12:00'); x.classList.toggle('pre', xd > dp.a && xd <= d); }); };
  });
  $$('#dp [data-nav]').forEach(b => b.onclick = () => { dp.view = new Date(v.getFullYear(), v.getMonth() + +b.dataset.nav, 1); drawPicker(); });
  $('#dp [data-close]').onclick = () => { pendingAdd = null; close('#dpov'); };
  $('#dp [data-clear]').onclick = () => { dp.a = dp.b = null; drawPicker(); };
  $('#dp [data-ok]').onclick = () => { start = dp.a; end = dp.b; repriceCart(); close('#dpov'); render(true);
    if (pendingAdd) { const e = LC.equipos.find(x => x.id === pendingAdd); pendingAdd = null; if (inSeason(e) && avail(e)) sizeSheet(e); }
    else $('#equipos')?.scrollIntoView({ behavior: 'smooth' }); };
}

render();
}
