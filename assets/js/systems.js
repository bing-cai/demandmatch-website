/* Ported from 09_DemandMatch_io for the atelier site: the heading uses the page's serif h2 / sub and its text
   lives in site.js (sy_*); the stage is an oil painting that clears up when the autopilot goes on (systems.css).
   Version 7: #systems, after the hero film. It replaces the separate layer section: the heading says what the
   autopilot does (aggregate scattered information), and under the stage the processes it runs, inbound and outbound.
   Version 5: #systems, after the hero film. Built like GeneralMind's "Reality is messy and distributed across three
   system types": a heading, an "Activate Autopilot" switch, and a grey stage with the key account manager's three kinds
   of systems on the left (communication, work, record) running into a laptop on the right. Off, the laptop shows the
   desktop as it is today: Outlook, a data sheet, Teams, the allocation sheet, SAP, pings. On, it shows one DemandMatch
   screen where every request is already checked. The switch flips by itself while the section is in view, until
   someone uses it. The screen is laid out at 1280 × 800 and scaled to fit, like the film. The switch turns on once,
   when the stage is well in view, and never flips back by itself; a click always works and ends the automatic part.
   Once the section has left the screen entirely it goes back to off unseen, so the flip plays again next time. */
(() => {
  const host = document.getElementById('systems'); if (!host) return;
  const lang = () => window.UI?.lang || document.documentElement.lang || 'de';
  const L = (en, de) => (lang() === 'de' ? de : en);
  const ph = n => `<i class="ph-light ph-${n}" aria-hidden="true"></i>`;
  const base = window.SHARED_BASE || '../shared/';
  const src = n => new URL(`${base}logos/${n}.svg`, document.baseURI).href;
  const mask = (n, c) => `<span class="fm-mask" style="--m:url('${src(n)}');--c:${c}"></span>`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = false, touched = false, timer = 0, size = '';
  // THE SALES PAGE (vertrieb/, en/sales/) shows this as "before and after": its heading sits on the painting, the switch
  // reads "DemandMatch  OFF / ON" instead of "Autopilot", and the persona is the account executive (Richard, 2026-12-01)
  const SALES = document.body.classList.contains('sales-page');
  const AP = () => 'DemandMatch';

  // ------------------------------------------------------------------ the three kinds of systems
  const tile = (bg, inner) => `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="${bg}"/>${inner}</svg>`;
  const txt = (s, x, y, size, fill = '#fff', w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="${w}" font-size="${size}" fill="${fill}">${s}</text>`;
  const OWN = {
    pdf: tile('#fff', `<path d="M15 8h14l9 9v23a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#f3f4f6" stroke="#d6d8dc"/><path d="M29 8v7a2 2 0 0 0 2 2h7" fill="#e5e7eb"/><path d="M19 27c3-9 5-12 6-10s-4 9-9 12 3-3 10-3 6 3 2 2-6-6-6-6" fill="none" stroke="#e5322d" stroke-width="1.8" stroke-linecap="round"/><rect x="11" y="31" width="26" height="9" rx="2" fill="#e5322d"/>${txt('PDF', 24, 38.4, 7.6)}`),
    snowflake: tile('#fff', `<g stroke="#29b5e8" stroke-width="3.2" stroke-linecap="round"><path d="M24 9v30M11 16.5l26 15M11 31.5l26-15"/></g><g fill="none" stroke="#29b5e8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10.5l4 4 4-4M20 37.5l4-4 4 4"/></g><circle cx="24" cy="24" r="3.4" fill="#fff" stroke="#29b5e8" stroke-width="2"/>`),
    ppt: tile('#fff', `<circle cx="28" cy="24" r="13" fill="#ed6c47"/><path d="M28 11a13 13 0 0 1 13 13H28z" fill="#ff8f6b"/><rect x="7" y="14" width="20" height="20" rx="3" fill="#c43e1c"/>${txt('P', 17, 29.5, 15)}`),
    qlik: tile('#fff', `<circle cx="23" cy="23" r="10" fill="none" stroke="#009848" stroke-width="5"/><path d="M29 29l7 7" stroke="#009848" stroke-width="5" stroke-linecap="round"/>`),
    oracle: tile('#e5322d', `<rect x="9" y="16" width="30" height="16" rx="8" fill="none" stroke="#fff" stroke-width="4"/>`),
    netsuite: tile('#1d3b57', `${txt('N', 24, 32, 22, '#fff', 800)}<rect x="12" y="36" width="24" height="3" rx="1.5" fill="#f9a01b"/>`),
    dynamics: tile('#fff', `<path d="M14 8l16 6v12l-8 3 10 3V40L14 34z" fill="#0b53ce"/><path d="M22 29l10-3v6z" fill="#3c8af8"/>`),
    salesforce: tile('#00a1e0', `<path d="M17 31a6 6 0 0 1-1-11.9 7 7 0 0 1 12.6-3 6 6 0 0 1 9 3.6A5.5 5.5 0 0 1 36 31z" fill="#fff"/>`),
    infor: tile('#e4002b', txt('infor', 24, 29, 11.5, '#fff', 700)),
    xentral: tile('#2c2c54', txt('X', 24, 32, 22, '#7cf2c4', 800)),
    pipedrive: tile('#1a1a1a', txt('p', 24, 31, 24, '#fff', 800)),
    shopware: tile('#189eff', txt('S', 24, 32, 22, '#fff', 800)),
    weclapp: tile('#fff', `<circle cx="24" cy="24" r="12" fill="#00b1a5"/>${txt('w', 24, 29.5, 15, '#fff', 800)}`),
    mail: tile('#3478f6', `<rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M10.5 15.5L24 26l13.5-10.5" fill="none" stroke="#3478f6" stroke-width="2.4"/>`),
    bgpt: tile('#10a37f', `<path d="M24 11l2.8 7.7L34.5 21l-7.7 2.8L24 31.5l-2.8-7.7L13.5 21l7.7-2.3z" fill="#fff"/>${txt('GPT', 24, 41, 7.5)}`),
    // the big icons, formerly borrowed from the film (film.js), which is no longer on the page
    outlook: tile('#fff', `<rect x="18" y="10" width="22" height="28" rx="3" fill="#28a8ea"/><path d="M18 22l11 7 11-7v14a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2z" fill="#0078d4"/><rect x="7" y="14" width="20" height="20" rx="3" fill="#0a64ad"/>${txt('O', 17, 29.5, 15)}`),
    teams: tile('#fff', `<circle cx="33" cy="15" r="5" fill="#7b83eb"/><rect x="27" y="21" width="14" height="15" rx="6" fill="#7b83eb"/><rect x="7" y="13" width="23" height="23" rx="3" fill="#5059c9"/>${txt('T', 18.5, 30, 16)}`),
    excel: tile('#fff', `<rect x="18" y="10" width="22" height="28" rx="3" fill="#21a366"/><path d="M29 10h9a2 2 0 0 1 2 2v8H29z" fill="#33c481"/><path d="M29 28h11v8a2 2 0 0 1-2 2h-9z" fill="#107c41"/><rect x="7" y="14" width="20" height="20" rx="3" fill="#107c41"/>${txt('X', 17, 29.5, 15)}`),
    word: tile('#fff', `<rect x="18" y="10" width="22" height="28" rx="3" fill="#41a5ee"/><rect x="18" y="19" width="22" height="10" fill="#2b7cd3"/><rect x="18" y="29" width="22" height="9" fill="#185abd"/><rect x="7" y="14" width="20" height="20" rx="3" fill="#185abd"/>${txt('W', 17, 29, 14)}`),
    phone: tile('#34c759', `<path d="M17 13c1.5-1 3-.5 3.6.9l1.6 3.5c.4 1-.1 2-.9 2.6l-1.4 1c1 2.6 3 4.7 5.6 5.7l1-1.4c.6-.8 1.7-1.2 2.6-.8l3.5 1.6c1.4.6 1.9 2.1.9 3.6l-1 1.4c-1.5 2-4.5 2.5-6.9 1.2-4.6-2.4-8.4-6.2-10.8-10.8-1.3-2.4-.8-5.4 1.2-6.9z" fill="#fff"/>`),
  };
  const LOGO = (n, c) => `<span class="fm-ic-wrap" style="background:#fff">${mask(n, c)}</span>`;
  OWN.whatsapp = LOGO('whatsapp', '#25d366'); OWN.sap = LOGO('sap', '#0a6ed1');
  window.SY_ICON = OWN;
  const art = k => OWN[k] || '';
  // [label, three big icons, the folder of nine small ones]
  const GROUPS = () => [
    [L('System of Communication', 'Kommunikation'), ['outlook', 'whatsapp', 'teams'],
      [art('phone'), LOGO('gmail', '#ea4335'), LOGO('slack', '#4a154b'), LOGO('telegram', '#26a5e4'), LOGO('wechat', '#07c160'), LOGO('zoom', '#2d8cff'), LOGO('googlemeet', '#00897b'), LOGO('signal', '#3a76f0'), art('mail')]],
    [L('System of Work', 'Arbeit'), ['word', 'excel', 'pdf'],
      [art('ppt'), LOGO('googledocs', '#4285f4'), LOGO('googlesheets', '#0f9d58'), LOGO('googledrive', '#1fa463'), LOGO('notion', '#111'), LOGO('dropbox', '#0061ff'), LOGO('box', '#0061d5'), LOGO('confluence', '#1868db'), art('bgpt')]],
    [L('System of Record', 'Führende Systeme'), ['sap', 'netsuite', 'dynamics'],
      [art('salesforce'), LOGO('hubspot', '#ff7a59'), art('oracle'), LOGO('odoo', '#714b67'), art('infor'), art('xentral'), LOGO('sage', '#00a650'), art('pipedrive'), art('snowflake')]],
  ];

  // ------------------------------------------------------------------ the screen, off: today's desktop
  const FILES = ['Preisliste_Q4.xlsx', 'CoA_26-0412.pdf', 'TDS_PA66-GF25.pdf', 'Allokation_v3.xlsx', 'AN-2026-4102.docx', 'Kunden_PP.xlsx'];
  const MAILS = () => [
    ['Ilka Schröder', L('RFQ 30 t PP copolymer, week 46', 'Anfrage 30 t PP-Copolymer, KW 46'), '07:52', 1],
    ['Tobias Brenner', L('Re: Offer AN-2026-4102?', 'AW: Angebot AN-2026-4102?'), '08:10', 1],
    ['Dr. Felix Haag', L('CoA for lot 26-0412 please', 'CoA zur Charge 26-0412 bitte'), '08:31', 0],
    ['Ostsee Sanitär', L('Price for 5 t ABS?', 'Preis für 5 t ABS?'), '08:44', 1],
    ['Katrin Vogt', L('GWIT 775 °C confirmed?', 'GWIT 775 °C bestätigt?'), '09:02', 0],
    ['ExxonMobil', L('Shipping notice: ETA moved', 'Avis: ETA verschoben'), '09:15', 1],
    ['Rheinform', L('Call-off 5 t Zytel', 'Abruf 5 t Zytel'), '09:21', 1],
    ['Spessart', L('Do you have POM in stock?', 'Haben Sie POM auf Lager?'), '09:30', 0],
    ['Hanse Closures', L('Re: Re: Re: delivery date', 'AW: AW: AW: Liefertermin'), '09:41', 1],
  ];
  const TDS = () => [[L('Density', 'Dichte'), '1,31 g/cm³'], [L('Tensile modulus', 'Zugmodul'), '8 000 MPa'], [L('Melting point', 'Schmelztemperatur'), '260 °C'], ['GWIT', '775 °C'], ['UL 94', 'HB'], [L('Moisture', 'Feuchte'), '≤ 0,2 %'], [L('Glass fibre', 'Glasfaser'), '25 %']];
  const CHAT = () => [['SM', 'Sven Martens', L('Who gets the HDPE surplus?', 'Wer bekommt den HDPE-Überbestand?')], ['LK', 'Lena Koch', L('Hanse is asking for the ETA again', 'Hanse fragt wieder nach der ETA')], ['SM', 'Sven Martens', L('And did anyone answer Ostsee?', 'Und hat jemand Ostsee geantwortet?')]];
  const SAPROWS = () => [['PP 7032E3', 'Hamburg', '22,0 t'], ['Marlex 9006', 'Hamburg', '14,5 t'], ['Ultramid A3X2G5', 'Duisburg', '0,0 t'], ['Ramapet N180', 'Hamburg', L('allocated', 'allokiert')], ['Hostaform C 9021', 'Hamburg', '6,2 t']];
  const PINGS = () => [['whatsapp', 'Merle Jansen', L('We need 24 t by Friday!', 'Brauchen 24 t bis Freitag!')], ['teams', 'Sven Martens', L('HDPE surplus?', 'HDPE-Überbestand?')], ['outlook', 'Tobias Brenner', L('Any news on our offer?', 'Neuigkeiten zum Angebot?')]];
  const sic = k => `<span class="sy-sic">${art(k)}</span>`;
  const bar = (k, title, cls = '') => `<div class="sy-tt ${cls}">${sic(k)}<b>${title}</b><span class="sy-dots"><i></i><i></i><i></i></span></div>`;

  const desktop = () => `<div class="sy-desk">
      <div class="sy-files">${FILES.map(f => `<span><i class="${/xlsx$/.test(f) ? 'x' : /pdf$/.test(f) ? 'p' : 'w'}"></i><b>${f}</b></span>`).join('')}</div>
      <div class="sy-w sy-ol" style="--d:0">${bar('outlook', `Outlook · ${L('Inbox', 'Posteingang')}`)}<em class="sy-badge">47</em>
        <div class="sy-olb"><nav><b>${L('Inbox', 'Posteingang')} <u>47</u></b><span>${L('Sent', 'Gesendet')}</span><span>${L('Drafts', 'Entwürfe')} <u>6</u></span><span>${L('Follow up', 'Nachfassen')}</span><span>${L('Archive', 'Archiv')}</span></nav>
        <ul>${MAILS().map(([w, s, t, u]) => `<li class="${u ? 'u' : ''}"><b>${w}</b><span>${s}</span><time>${t}</time></li>`).join('')}</ul></div></div>
      <div class="sy-w sy-sap" style="--d:1">${bar('sap', `SAP · ${L('Stock overview (MMBE)', 'Bestandsübersicht (MMBE)')}`, 'sap')}
        <table><thead><tr><th>Material</th><th>${L('Plant', 'Werk')}</th><th>${L('Free', 'Frei')}</th></tr></thead><tbody>${SAPROWS().map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="sy-w sy-xl" style="--d:2">${bar('excel', 'Allokation_PET_Q4_final_v3.xlsx', 'xl')}
        <div class="sy-grid">${['', 'A', 'B', 'C', 'D'].map(c => `<span class="h">${c}</span>`).join('')}${['Weser', 'Hanse', 'Rheinform', 'Medplast', 'Elbtal', 'Harzer', 'Lippe', 'Emsland', 'Sauerland', 'Novaform'].map((k, r) => `<span class="h">${r + 1}</span><span>${k}</span><span>${(r * 7) % 40 + 5} t</span><span class="${[1, 4, 7].includes(r) ? 'y' : r === 2 ? 'r' : ''}">${['A', 'B', 'A', 'C', 'B'][r % 5]}</span><span>${[1, 4, 7].includes(r) ? '??' : r === 2 ? L('short', 'fehlt') : 'ok'}</span>`).join('')}</div></div>
      <div class="sy-w sy-tm" style="--d:3">${bar('teams', `Teams · ${L('Sales polyolefins', 'Vertrieb Polyolefine')}`, 'tm')}
        <div class="sy-chat">${CHAT().map(([a, n, m]) => `<p><i>${a}</i><span><b>${n}</b>${m}</span></p>`).join('')}<div class="sy-input">${L('Type a message', 'Nachricht eingeben')}</div></div></div>
      <div class="sy-w sy-pdf" style="--d:4">${bar('pdf', 'TDS_PA66-GF25.pdf · 1/3')}
        <div class="sy-page"><div class="sy-ph"><b>${L('TECHNICAL DATA SHEET', 'TECHNISCHES DATENBLATT')}</b><span>PA66-GF25 · ${L('heat stabilised', 'wärmestabilisiert')}</span></div>
          <table>${TDS().map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>
          <div class="sy-lines">${Array.from({ length: 9 }, (_, i) => `<i style="width:${[96, 88, 92, 70, 95, 84, 90, 60, 78][i]}%"></i>`).join('')}</div></div></div>
      <div class="sy-pings">${PINGS().map(([k, n, m], i) => `<div class="sy-ping" style="--i:${i}">${sic(k)}<span><b>${n}</b>${m}</span><time>${L('now', 'jetzt')}</time></div>`).join('')}</div>
    </div>`;

  // ------------------------------------------------------------------ the screen, on: one DemandMatch screen
  const REQS = () => [
    ['Sauerland Haushaltswaren', L('RFQ 30 t PP copolymer', 'Anfrage 30 t PP-Copolymer'), L('21 Oct', '21. Okt'), L('Quote', 'Angebot'), '30 t', 'ok', '€ 84,4k', ['ok', L('Draft ready', 'Entwurf bereit')]],
    ['Novaform Automotive', L('Re: Offer AN-2026-4102', 'AW: Angebot AN-2026-4102'), L('21 Oct', '21. Okt'), L('Follow-up', 'Nachfassen'), '12 t', 'ok', '€ 53,7k', ['ok', L('Call planned', 'Anruf geplant')]],
    ['Medplast', L('CoA for lot 26-0412', 'CoA zur Charge 26-0412'), L('21 Oct', '21. Okt'), L('Document', 'Dokument'), '–', '–', '–', ['done', L('Sent', 'Gesendet')]],
    ['Ostsee Sanitär', L('Price for 5 t ABS?', 'Preis für 5 t ABS?'), L('21 Oct', '21. Okt'), L('Price', 'Preis'), '5 t', 'ok', '€ 11,2k', ['ok', L('Scale ready', 'Staffel bereit')]],
    ['Rheinform', L('Call-off 5 t Zytel', 'Abruf 5 t Zytel'), L('21 Oct', '21. Okt'), L('Call-off', 'Abruf'), '5 t', 'ok', '€ 19,8k', ['ok', L('Order in SAP', 'Auftrag in SAP')]],
    ['Hanse Closures', L('Re: delivery date', 'AW: Liefertermin'), L('20 Oct', '20. Okt'), 'ETA', '18 t', 'part', '€ 41,0k', ['ask', L('Check with you', 'Rückfrage')]],
    ['Spessart Möbelbeschläge', L('POM in stock?', 'POM auf Lager?'), L('20 Oct', '20. Okt'), L('Stock', 'Bestand'), '8 t', 'no', '€ 23,5k', ['ok', L('Alternative ready', 'Alternative bereit')]],
  ];
  const avail = v => v === 'ok' ? `<span class="sy-av ok">${L('in stock', 'verfügbar')}</span>` : v === 'part' ? `<span class="sy-av part">${L('partly', 'teilweise')}</span>` : v === 'no' ? `<span class="sy-av no">${L('none', 'keiner')}</span>` : '–';
  const app = () => `<div class="sy-app">
      <aside><div class="sy-logo">${mask('demandmatch', 'var(--app)')}<b>DemandMatch</b></div>
        <p>${ph('envelope-simple')}E-Mail</p><span>${L('Inbox', 'Posteingang')}</span><span>${L('Sent', 'Gesendet')}</span>
        <p>${ph('tray-arrow-down')}Inbound</p><span class="on">${L('Requests', 'Anfragen')}</span><span>${L('Offers', 'Angebote')}</span><span>${L('Follow-ups', 'Nachfassen')}</span>
        <p>${ph('paper-plane-tilt')}Outbound</p><span>Demand Match</span><span>${L('Pipeline planning', 'Pipeline-Planung')}</span>
        <p>${ph('chart-line')}${L('Analytics', 'Analyse')}</p><span>KPIs</span><span>Insights</span>
        <div class="sy-me"><i>KA</i><span><b>Account Executive</b><small>Polyolefine · Nord</small></span></div></aside>
      <div class="fm-main">
        <div class="sy-crumb">${ph('tray-arrow-down')}${L('Requests', 'Anfragen')}</div>
        <div class="sy-tabs"><b>${L('All customers', 'Alle Kunden')}</b><span>${L('All lines', 'Alle Positionen')}</span><span>${L('All emails', 'Alle E-Mails')}</span></div>
        <div class="sy-kpis">${[['128', '€ 4,2 Mio', L('All requests', 'Alle Anfragen')], ['74', '€ 2,6 Mio', L('Answered', 'Beantwortet')], ['31', '€ 1,2 Mio', L('Draft ready', 'Entwurf bereit')], ['23', '€ 0,4 Mio', L('Need you', 'Rückfrage nötig')]].map(([n, v, k], i) => `<div style="--i:${i}"><b>${n}</b><em>${v}</em><small>${k}</small></div>`).join('')}</div>
        <div class="sy-tools"><span class="sy-search">${ph('magnifying-glass')}${L('Search…', 'Suchen…')}</span><span>${ph('buildings')}${L('Customer', 'Kunde')}</span><span>${ph('tag')}${L('Request type', 'Art der Anfrage')}</span><span>${ph('sliders-horizontal')}${L('More filters', 'Weitere Filter')}</span>
          <span class="r">${ph('download-simple')}Download</span><span class="sy-ap">${AP()}<i class="sy-tg"><i></i></i></span></div>
        <table class="sy-tbl"><thead><tr class="g"><th colspan="4">${L('EMAIL', 'E-MAIL')}</th><th colspan="4">${L('CHECKED BY DEMANDMATCH', 'VON DEMANDMATCH GEPRÜFT')}</th><th></th></tr>
          <tr><th>${L('Customer', 'Kunde')}</th><th>${L('Subject', 'Betreff')}</th><th>${L('Date', 'Datum')}</th><th>${L('Type', 'Art')}</th><th>${L('Qty', 'Menge')}</th><th>${L('Stock', 'Bestand')}</th><th>${L('Value', 'Wert')}</th><th>Status</th><th>${L('Next step', 'Nächster Schritt')}</th></tr></thead>
          <tbody>${REQS().map(([c, s, d, t, q, a, v, [st, sl]], i) => `<tr style="--i:${i}"><td>${c}</td><td>${s}</td><td>${d}</td><td><span class="sy-cat">${t}${ph('caret-down')}</span></td><td>${q}</td><td>${avail(a)}</td><td>${v}</td><td><span class="sy-st ${st}">${sl}</span></td><td><span class="sy-btn">${L('View', 'Ansehen')}</span></td></tr>`).join('')}</tbody></table>
        <div class="sy-foot"><span>${L('Rows per page', 'Zeilen pro Seite')} <b>25</b></span><span class="r">‹ ${L('Previous', 'Zurück')} <b>1</b> 2 3 … ${L('Next', 'Weiter')} ›</span></div>
      </div>
    </div>`;


  // ------------------------------------------------------------------ page
  function render() {
    const t = window.UI.t;
    // THE HEAD, on the painting: the heading as a white label on the left, the switch on the right as one big rocker:
    // "DemandMatch" on its edge, AUS / AN as two halves, each saying what that state means; a filled block slides
    // between them. Heading, switch, stage and the try button fit one screen (Richard, 2026-12-01)
    const head = `<div class="sy-head sy-head2">
        <div class="sy-title rv"><h2 class="h2">${t(SALES ? 's_sy_h' : 'sy_h')}</h2>${SALES ? `<p class="sub">${t('s_sy_sub')}</p>` : `<p class="sub sy-auto">${t('o3_p')}</p>`}</div>
        <button class="sy-switch sy-rocker rv" type="button" role="switch" aria-checked="false" aria-label="DemandMatch">
          <span class="sy-rk-tag" aria-hidden="true">DemandMatch</span><span class="sy-rk-fill" aria-hidden="true"></span>
          <span class="sy-rk sy-rk-off"><b><i></i>${L('OFF', 'AUS')}</b><small>${t('s_sy_off')}</small></span>
          <span class="sy-rk sy-rk-on"><b><i></i>${L('ON', 'AN')}</b><small>${t('s_sy_on')}</small></span>
        </button>
      </div>`;
    // the heading sits on the painting (Richard, 2026-12-01: not on a grey band above a hard edge), on both pages
    const bar = host.querySelector('.s-ch'); // the sales page's chapter bar "00 The problem" survives the redraw
    host.innerHTML = `<div class="wrap">
      <div class="sy-scene"><div class="sy-bg" aria-hidden="true"></div>${head}
      <div class="sy-stage rv">
        <svg class="sy-wires" aria-hidden="true"></svg>
        <div class="sy-groups">${GROUPS().map(([label, big, small], g) => `<div class="sy-group" style="--g:${g}"><span class="sy-label">${label}</span>
          ${big.map(k => `<span class="sy-ic">${art(k)}</span>`).join('')}<span class="sy-ic sy-folder">${small.map(s => `<span>${s}</span>`).join('')}</span></div>`).join('')}</div>
        <div class="sy-lap"><div class="sy-lid"><div class="sy-screen"><span class="sy-notch"></span><div class="sy-fit"><div class="sy-canvas">${desktop()}${app()}</div></div></div></div><div class="sy-deck"><span></span></div></div>
      </div></div>
      <div class="sy-try rv"><button class="sy-try-b" type="button" data-open-app><i class="ph-light ph-cursor-click" aria-hidden="true"></i><span>${t('try')}</span></button>
        ${SALES ? (host.dataset.product ? `<a class="btn btn-soft sy-sales" href="${host.dataset.product}"><span>${t('s_to_product')}</span><span class="btn-ic" aria-hidden="true"><i class="ph-light ph-arrow-right"></i></span></a>` : '')
          : `<a class="btn btn-soft sy-sales" href="${t('s_link')}"><span>${t('s_try_sales')}</span><span class="btn-ic" aria-hidden="true"><i class="ph-light ph-arrow-right"></i></span></a>`}</div>
    </div>`;
    if (bar) host.querySelector('.wrap').prepend(bar);
    host.querySelectorAll('.rv').forEach(el => (reduced || host.dataset.seen ? el.classList.add('in') : io.observe(el)));
    set(on); fit(); requestAnimationFrame(wires);
  }
  function sparkle() { return `<svg viewBox="0 0 24 24"><path d="M10 3l1.9 5.6L17.5 10.5l-5.6 1.9L10 18l-1.9-5.6L2.5 10.5l5.6-1.9z" fill="currentColor"/><path d="M18.5 2.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor"/></svg>`; }
  function set(v) {
    on = v; host.classList.toggle('is-on', on);
    const sw = host.querySelector('.sy-switch'); if (sw) sw.setAttribute('aria-checked', String(on));
  }
  // scale the 1280 × 800 screen to the laptop
  function fit() { const s = host.querySelector('.sy-screen'), f = host.querySelector('.sy-fit'); if (s && f) f.style.setProperty('--s', s.clientWidth / 1280); }
  // the wires: from each group, right to a spine, down or up along it, then into the laptop
  function wires() {
    const st = host.querySelector('.sy-stage'), svg = host.querySelector('.sy-wires'), lap = host.querySelector('.sy-screen');
    if (!st || !svg || !lap || getComputedStyle(svg).display === 'none') return;
    const S = st.getBoundingClientRect(), B = lap.getBoundingClientRect();
    const gs = [...host.querySelectorAll('.sy-group')].map(g => g.getBoundingClientRect());
    const my = B.top + B.height / 2 - S.top, lx = B.left - S.left - 2;
    const gx = Math.max(...gs.map(g => g.right - S.left));
    const sx = gx + (lx - gx) * .45, r = Math.min(28, (lx - gx) * .3);
    const paths = gs.map(g => {
      const y = g.top + g.height / 2 - S.top, x = g.right - S.left, dy = my - y, sg = Math.sign(dy);
      if (Math.abs(dy) < 2 * r) return `M${x} ${y}H${lx}`;
      return `M${x} ${y}H${sx - r}Q${sx} ${y} ${sx} ${y + sg * r}V${my - sg * r}Q${sx} ${my} ${sx + r} ${my}H${lx}`;
    });
    const PAINT = ['var(--navy)', 'var(--racing)', 'var(--bordeaux)']; // the paint tokens in freight.css
    svg.setAttribute('viewBox', `0 0 ${S.width} ${S.height}`);
    svg.innerHTML = paths.map(d => `<path class="w" d="${d}"/>`).join('') + paths.map((d, i) => `<path class="g" pathLength="100" style="--i:${i}" d="${d}"/><path class="f" pathLength="100" style="--i:${i}; --c:${PAINT[i % 3]}" d="${d}"/><path class="f f2" pathLength="100" style="--i:${i + 1.5}; --c:${PAINT[i % 3]}" d="${d}"/>`).join('');
  }
  // the stage well in view: turn on once, after a beat; out of view entirely: back to off, unseen
  function watch(e) {
    host.classList.toggle('sy-vis', e.isIntersecting);
    if (touched || reduced) return;
    if (e.intersectionRatio >= .55 && !on) { clearTimeout(timer); timer = setTimeout(() => set(true), 700); }
    else if (e.intersectionRatio < .55) clearTimeout(timer);
    if (!e.isIntersecting && on) { host.classList.add('sy-snap'); set(false); void host.offsetWidth; host.classList.remove('sy-snap'); }
  }
  host.addEventListener('click', e => { if (!e.target.closest('.sy-switch')) return; touched = true; clearTimeout(timer); set(!on); });
  host.addEventListener('mousedown', e => { if (e.target.closest('.sy-switch')) e.preventDefault(); }); // no focus ring on a mouse click
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); host.dataset.seen = 1; } }), { threshold: 0.05 });
  let stageIO;
  const observe = () => { stageIO?.disconnect(); stageIO = new IntersectionObserver(([e]) => watch(e), { threshold: [0, .55] }); const st = host.querySelector('.sy-stage'); if (st) stageIO.observe(st); };
  // only when the size really changed: redraw the wires and rescale the screen
  new ResizeObserver(() => { const k = `${host.clientWidth}`; if (k === size) return; size = k; fit(); wires(); }).observe(host);
  if (reduced) on = true;
  render(); observe();
  document.fonts?.ready.then(wires);
  window.UI?.onLang(() => { render(); observe(); });
})();
