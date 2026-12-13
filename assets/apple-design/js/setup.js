/* The setup page (setup/): builds the setup sheet from the forms. Nothing is stored and nothing is sent from here:
   the sheet leaves only through the visitor's own mail app, the clipboard or a text file. */
(function () {
  'use strict';
  var EMAIL = 'hello@demandmatch.io';
  var GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var DE = document.documentElement.lang === 'de';
  var T = DE ? {
    parts: ['STUFE 1: DATEIEN', 'STUFE 2: POSTFACH (Microsoft 365)', 'STUFE 2: SAP-DATEN (Snowflake)', 'STUFE 2: CRM', 'STUFE 2: RÜCKSCHREIBEN NACH SAP (optional)'],
    title: 'DemandMatch Einrichtung: Ihre Angaben', end: 'Diese Übersicht enthält keine Passwörter, Schlüssel oder Datendateien.',
    empty: 'Ihre Eingaben erscheinen hier, während Sie tippen.', subject: 'DemandMatch Einrichtung',
    copied: 'Kopiert.', blocked: 'Das Kopieren wurde blockiert. Markieren Sie stattdessen den Text rechts.', select: 'Markieren Sie den Text rechts und kopieren Sie ihn.',
    file: 'demandmatch-einrichtung.txt', saved: 'Gespeichert als demandmatch-einrichtung.txt.'
  } : {
    parts: ['STAGE 1: FILES', 'STAGE 2: MAILBOX (Microsoft 365)', 'STAGE 2: SAP DATA (Snowflake)', 'STAGE 2: CRM', 'STAGE 2: SAP WRITE-BACK (optional)'],
    title: 'DemandMatch setup sheet', end: 'No passwords, keys or data files in this sheet.',
    empty: 'Your entries appear here as you type.', subject: 'DemandMatch setup',
    copied: 'Copied.', blocked: 'Copying was blocked. Select the text on the right instead.', select: 'Select the text on the right and copy it.',
    file: 'demandmatch-setup.txt', saved: 'Saved as demandmatch-setup.txt.'
  };
  var PARTS = ['f-1', 'f-mail', 'f-data', 'f-crm', 'f-sap'].map(function (id, i) { return [id, T.parts[i]]; });
  var $ = function (id) { return document.getElementById(id); };
  var fields = [].slice.call(document.querySelectorAll('[data-k]'));
  var out = $('out'), said = $('said'), saidT;

  function sheet() {
    var lines = [T.title, new Date().toISOString().slice(0, 10), ''];
    PARTS.forEach(function (p) {
      var rows = [].slice.call($(p[0]).querySelectorAll('[data-k]'))
        .filter(function (f) { return f.value.trim(); })
        .map(function (f) { return f.dataset.k + ': ' + f.value.trim(); });
      if (rows.length) lines.push(p[1], rows.join('\n'), '');
    });
    lines.push(T.end);
    return lines.join('\n');
  }

  function draw() {
    var done = fields.filter(function (f) { return f.value.trim(); }).length;
    var text = sheet();
    $('n-done').textContent = done;
    $('n-all').textContent = fields.length;
    out.textContent = done ? text : T.empty;
    out.classList.toggle('empty', !done);
    var company = (document.querySelector('[name=company]').value || '').trim();
    $('b-mail').href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(T.subject + (company ? ': ' + company : '')) +
      '&body=' + encodeURIComponent(text);
  }

  function say(text) {
    said.textContent = text;
    clearTimeout(saidT);
    saidT = setTimeout(function () { said.textContent = ''; }, 4000);
  }

  // an ID that doesn't look like one gets a quiet hint once the field is left
  document.querySelectorAll('[data-guid]').forEach(function (f) {
    var err = f.parentNode.querySelector('.err');
    err.id = 'err-' + f.name;
    f.addEventListener('blur', function () {
      var bad = f.value.trim() !== '' && !GUID.test(f.value.trim());
      err.hidden = !bad;
      f.classList.toggle('bad', bad);
      if (bad) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', err.id); }
      else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    });
  });

  document.addEventListener('input', draw);
  document.addEventListener('change', draw);
  document.querySelectorAll('form').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); }); });

  $('b-copy').addEventListener('click', function () {
    var text = sheet();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { say(T.copied); }, function () { say(T.blocked); });
    } else { say(T.select); }
  });

  $('b-save').addEventListener('click', function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([sheet()], { type: 'text/plain' }));
    a.download = T.file;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    say(T.saved);
  });

  // leaving with entries that were never sent: the browser asks once
  var sent = false;
  ['b-mail', 'b-copy', 'b-save'].forEach(function (id) { $(id).addEventListener('click', function () { sent = true; }); });
  document.addEventListener('input', function () { sent = false; });
  window.addEventListener('beforeunload', function (e) {
    if (!sent && fields.some(function (f) { return f.value.trim(); })) { e.preventDefault(); e.returnValue = ''; }
  });

  draw();
})();
