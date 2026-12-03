/* DemandMatch, atelier edition. All page text (DE default, EN), the UI shim the product app reads (window.UI),
   entrance + scroll reveals, and the small product moments in the four cards. No libraries. */
(() => {
  const EMAIL = 'hello@demandmatch.io';
  const root = document.documentElement;
  const qa = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const T = {
    de: {
      title: 'DemandMatch · Exponentielles Wachstum bei Umsatz und Marge',
      skip: 'Zum Inhalt', nav_value: 'Nutzen', nav_faq: 'Fragen', nav_pricing: 'Preise', nav_roi: 'Business Case', nav_product: 'Produkt', nav_why: 'Warum', nav_how: 'So funktioniert es', nav_pilot: 'Pilot',
      cta: 'Fit-Check anfragen', cta_try: 'Produkt ausprobieren', mail_subject: 'DemandMatch: Fit-Check',
      fc_h: 'Fit-Check anfragen', fc_lead: 'Kostenlos, 30 Minuten. Ein paar Eckdaten vorab, damit wir nur sprechen, wo es passt. Dauert etwa eine Minute.',
      fc_name: 'Name', fc_email: 'Geschäftliche E-Mail', fc_company: 'Unternehmen', fc_role: 'Ihre Rolle', fc_opt: 'optional',
      fc_ind: 'Branche', fc_ind_o: ['Chemie', 'Kunststoffe', 'Metalle', 'Industriegüter', 'Lebensmittelzutaten', 'Andere'],
      fc_rev: 'Jahresumsatz', fc_rev_o: ['Unter 1 Mrd. €', '1 bis 5 Mrd. €', '5 bis 20 Mrd. €', 'Über 20 Mrd. €'],
      fc_erp: 'ERP', fc_erp_o: ['SAP S/4HANA', 'SAP ECC', 'Microsoft Dynamics', 'Oracle', 'Infor', 'Anderes'],
      fc_team: 'Personen im Vertrieb', fc_team_o: ['Unter 50', '50 bis 200', '200 bis 500', 'Über 500'],
      fc_msg: 'Was sollten wir wissen?', fc_msg_ph: 'Zum Beispiel: welche Produktfamilie, welches Land zuerst, wo es heute am meisten hakt',
      fc_send: 'Anfrage senden', fc_privacy: 'Wir nutzen Ihre Angaben nur, um das Gespräch vorzubereiten.', fc_close: 'Schließen',
      fc_mail_h: 'Fast geschafft.', fc_mail_p: 'Ihr E-Mail-Programm hat sich mit allen Angaben geöffnet. Bitte nur noch auf Senden drücken.',
      fc_mail_alt: 'Hat sich nichts geöffnet? Kopieren Sie die Angaben und schreiben Sie an', fc_copy: 'Angaben kopieren', fc_copied: 'Kopiert',
      fc_ok_h: 'Danke, wir melden uns.', fc_ok_p: 'Ihre Anfrage ist bei uns angekommen. Wir schlagen Ihnen einen Termin für den Fit-Check vor.',
      fc_err: 'Das hat nicht geklappt. Bitte schreiben Sie uns direkt an', fc_subject: 'Fit-Check', fc_body: 'Anfrage für einen Fit-Check',
      in_tag: 'VIDEO · 1 MINUTE', in_h: 'Eine Minute<br><span class="mute">von den Menschen dahinter.</span>', in_p: 'Bing und Richard über das Problem, das wir lösen, wie DemandMatch es löst und wie ein Fit-Check abläuft.', in_soon: 'Video folgt', in_play: 'Video abspielen',
      fc_tag: 'FIT-CHECK · 30 MIN', fc_tag_mail: 'NOCH EIN SCHRITT', fc_tag_ok: 'ANGEKOMMEN',
      h1: 'Ermöglichen Sie exponentielles Wachstum bei Umsatz und Marge.',
      lead: 'DemandMatch gleicht Ihren Bestand automatisch mit dem Bedarf Ihrer Kunden ab.',
      for: 'Für Chemie-, Kunststoff- und Industriedistributoren ab 1 Mrd. € Umsatz.',
      cta_see: 'So sieht es aus',
      both_eyebrow: 'In beide Richtungen', both_h: 'Bedarf findet Bestand.<br><span class="mute">Bestand findet Bedarf.</span>',
      b1_k: 'Wenn eine Anfrage kommt', b1_h: 'Die Anfrage findet den richtigen Bestand.', b1_p: 'Aus jeder E-Mail und jedem Anruf: welches Material, aus welchem Lager, mit welcher Marge. In Minuten statt Stunden.',
      b2_k: 'Wenn Ware liegt', b2_h: 'Der Bestand findet seine Kunden.', b2_p: 'Überbestand und Ware im Zulauf gehen an die Kunden, die genau das kaufen, bevor sie altert oder abgeschrieben wird.',
      b2_lot: 'HDPE Lebensmittel', b2_free: '40 t frei', b2_r1: 'Kauft alle 3 Wochen HDPE', b2_r2: 'Gleiche Type im Frühjahr', b2_foot: 'Zwei Nachrichten warten auf Freigabe',
      v_eyebrow: 'Was es bringt', v_h: 'Mehr Umsatz, bessere Marge.<br><span class="mute">Und ein Vertrieb, der verkauft statt sucht.</span>',
      o1_h: 'Mehr Umsatz', o1_p: 'Keine Anfrage bleibt liegen, kein Kunde wird vergessen. Jede Gelegenheit liegt als fertiges Angebot bereit.',
      o2_h: 'Bessere Marge', o2_p: 'Jedes Angebot rechnet mit Fracht, Lager und Ihren Preisregeln. Und Ware, die liegt, wird verkauft statt abgeschrieben.',
      o2_ui: 'Angebot geprüft', o2_r1: 'Preisregel', o2_v1: 'Kundenstaffel', o2_r2: 'Fracht', o2_v2: 'Hamburg nach Bremen', o2_r3: 'Lager', o2_v3: 'Altbestand zuerst', o2_r4: 'Marge', o2_v4: 'Über Ziel',
      o3_h: 'Automatisch', o3_p: 'Lesen, abgleichen, Angebot schreiben: das läuft von selbst, auf Ihren bestehenden Systemen. Ihr Team gibt nur frei.',
      film_eyebrow: 'Vorher und nachher', film_h: 'Ein Vormittag im Vertrieb.<br><span class="mute">Erst von Hand, dann mit DemandMatch.</span>',
      t1_h: 'Nur lesend', t1_p: 'DemandMatch liest aus ERP, CRM und Postfach und ändert dort nichts.',
      t2_h: 'Ein Mensch gibt frei', t2_p: 'Kein Angebot und keine E-Mail geht raus, bevor Ihr Vertrieb es gesehen hat.',
      t3_h: 'Ihre Daten bleiben bei Ihnen', t3_p: 'Kein Umzug, keine Kopie Ihrer Systeme. Die Daten bleiben, wo sie sind.',
      t4_h: 'Mit Ihrer IT abgestimmt', t4_p: 'Anbindung und Rechte legen wir gemeinsam mit Ihrer IT fest.',
      works: 'Liest aus Ihren bestehenden Systemen',
      film_cap: 'Gespielt mit Beispieldaten.',
      sy_eyebrow: 'So funktioniert es',
      sy_h: 'Drei Systeme.<br><span class="mute">Eine Liste.</span>',
      sy_lead: 'Heute holt Ihr Vertrieb den Kontext aus Outlook, Excel, SAP und dem CRM und gleicht ihn im Kopf ab. DemandMatch liest aus allen und bündelt es, von der ersten Anfrage bis zum Auftrag in SAP. Nichts wird ersetzt.',
      try_eyebrow: 'Selbst ausprobieren', try_h: 'Probieren Sie es selbst.<br><span class="mute">Das echte Produkt, mit Beispieldaten.</span>',
      try: 'Zum Ausprobieren klicken', full: 'Vollbild', close_app: 'Schließen', try_dlg: 'DemandMatch ausprobieren, mit Beispieldaten', tabs_label: 'Bereiche des Produkts',
      tabs: [
        ['today', 'sun-horizon', 'Heute', 'Ihr Arbeitstag, sortiert nach dem, was Umsatz bringt. Jede Aufgabe mit Grund und Quelle.'],
        ['inbox', 'tray', 'Posteingang', 'E-Mails, Anrufe und CRM-Einträge, schon gelesen und als Bedarf erfasst.'],
        ['offer', 'file-text', 'Angebot', 'Das Angebot ist geschrieben, Preise und Marge geprüft. Sie sehen es an und geben frei.'],
        ['opps', 'chart-bar-horizontal', 'Pipeline', 'Jede Gelegenheit auf einer Zeitleiste, auch die wiederkehrenden aus dem Kaufrhythmus.'],
        ['gpt', 'chat-circle-text', 'Fragen', 'Bestand, Preise, Datenblätter, Alternativen. Fragen Sie, die Antwort nennt ihre Quelle.']
      ],
      why_eyebrow: 'Das Problem',
      why1: 'Anfragen warten im Postfach.', why2: 'Bestand wartet im Lager.', why3: 'Dazwischen geht Umsatz verloren.', why4: 'DemandMatch bringt beides zusammen.',
      how_a: 'Also haben wir eine Ebene gebaut,', how_b: 'die über Ihren Systemen liegt.',
      c1_h: 'Liest, was schon da ist.', c1_p: 'ERP, CRM, Postfach und Telefon. Lesend, ohne Systemwechsel.',
      c1_ui: 'Verbundene Quellen', c1_mail: 'Postfach', c1_r1: 'Bestand, Preise', c1_r2: 'Kunden, Verlauf', c1_r3: 'Anfragen', c1_r4: 'Nachrichten',
      c2_h: 'Versteht jede Anfrage.', c2_p: 'Produkt, Menge, Termin und Ort, aus jeder E-Mail und jedem Anruf.',
      c2_mail: 'Hallo Lena, für Mai brauchen wir wieder <mark>3 t PP 7032E3</mark>, Lieferung bis <mark>KW 19</mark> nach <mark>Bremen</mark>. Geht das zum alten Preis?',
      k_prod: 'Produkt', k_qty: 'Menge', k_date: 'Termin', k_date_v: 'KW 19', k_to: 'Ort',
      c3_h: 'Findet den passenden Bestand.', c3_p: 'Lager, Zulauf und Alternativen, mit Marge und Lieferzeit.',
      c3_need: 'Bedarf 3 t', c3_w1: 'Lager Hamburg', c3_w1s: '4,2 t frei · ab sofort', c3_fit: 'Passt', c3_w2: 'Zulauf KW 18', c3_w2s: '20 t · Rotterdam', c3_alt: 'Reserve', c3_margin: 'Marge nach Fracht',
      c4_h: 'Und Ihr Vertrieb gibt frei.', c4_p: 'Nichts geht raus, bevor ein Mensch es gesehen hat.',
      c4_t1: 'Angebot', c4_now: 'Jetzt', c4_m1: 'Novaform: 3 t PP 7032E3 aus Hamburg, 11,4 % Marge. Bereit zum Versand.', c4_ok: 'Freigeben',
      c4_t2: 'Nachfassen', c4_m2: 'Harzer Kunststoff hat seit 9 Tagen nicht geantwortet. Entwurf liegt bereit.', c4_ok2: 'Senden',
      c4_t3: 'Preisstaffel', c4_m3: 'Medplast fragt nur den Preis an: Staffel für 1, 3 und 5 t ist vorbereitet.', c4_ok3: 'Freigeben',
      c4_view: 'Ansehen', c4_sent: 'Gesendet',
      sp_eyebrow: 'Andersherum',
      sp_h: 'Ihr Bestand findet<br><span class="mute">seine Kunden von selbst.</span>',
      sp_sub: 'Ware im Zulauf, die noch niemand gekauft hat. Überbestand, der seit Wochen liegt. DemandMatch sieht, welche Kunden genau das brauchen, und bereitet jedem eine persönliche Nachricht vor.',
      sp_lot_k: 'Noch nicht verkauft', sp_lot_h: 'Ihr Produkt', sp_lot_t: 'Ihr Bestand', sp_lot_1: 'Zulauf KW 49 und Lager Hamburg', sp_lot_2: 'Sonderpreis −40 €/t bis Monatsende', sp_lot_3: 'Freigegeben vom Produktmanagement',
      sp_list_label: 'Kunden, die zu diesem Bestand passen',
      sp_rows: [
        ['Kunde 1', 'fit', 'Kauft dieses Produkt regelmäßig. Die nächste Bestellung steht bald an.', '', ''],
        ['Kunde 2', 'fit', 'Hat dasselbe Produkt schon bestellt.', '', ''],
        ['Kunde 3', 'maybe', 'Hat am Telefon danach gefragt.', '', ''],
        ['Kunde 4', 'no', 'Braucht eine andere Spezifikation.', '', ''],
        ['Kunde 5', 'no', 'Dieses Produkt passt nicht.', '', '']
      ],
      sp_fit: 'Passt', sp_maybe: 'Vielleicht', sp_no: 'Ausgelassen',
      sp_sum_a: 'Ihr Bestand an 3 Kunden, 2 bewusst ausgelassen.', sp_sum_b: 'Drei persönliche E-Mails warten auf Freigabe.', sp_open: 'Im Produkt ansehen',
      ge_h: 'Gemacht für deutsche Unternehmen.<br><span class="mute">Betriebsrat und Datenschutz im Plan.</span>',
      ge_items: [
        ['users-three', 'Betriebsrat', 'Software, die zeigt, was einzelne Mitarbeitende tun, braucht in Deutschland die Zustimmung des Betriebsrats. Sie bekommen von uns ein Informationspaket: welche Daten DemandMatch nutzt, wer was sieht und wofür. Wir planen dafür 4 bis 8 Wochen ein, parallel zur Potenzialanalyse.'],
        ['shield-check', 'Datenschutz', 'Auftragsverarbeitungsvertrag nach Art. 28 DSGVO, Angaben für Ihr Verarbeitungsverzeichnis und, wo nötig, Unterlagen für die Datenschutz-Folgenabschätzung. Wo die Daten verarbeitet werden, steht im Vertrag. Ihr Datenschutzbeauftragter hat alles vor dem Pilot.'],
        ['lock-key', 'IT-Sicherheit', 'Wir beantworten Ihren Sicherheitsfragebogen und zeigen, dass der Zugriff nur lesend ist. Zugänge und Rechte legen wir mit Ihrer IT fest und dokumentieren jede Verbindung.'],
        ['envelope-simple', 'Postfach', 'Wir lesen nur die Postfächer und Ordner, die Sie freigeben, etwa das Vertriebspostfach. Ist die private Nutzung der E-Mail erlaubt, klären wir das vorab mit Datenschutz und Betriebsrat.'],
        ['map-pin', 'Ein Land zuerst', 'Wir starten dort, wo Ihr ERP schon läuft, meist in Deutschland. Weitere Länder und neu gekaufte Gesellschaften kommen danach, eine nach der anderen.'],
        ['stairs', 'Preis in Stufen', 'Die Lizenz wächst mit dem Umfang: erst ein Land, dann die Gruppe. So passt jeder Schritt in Ihr Budget und Ihre Freigaben, und entschieden wird auf gemessenen Zahlen.']
      ],
      st_h: 'Jeder Schritt, jeder Preis.', st_step: 'Schritt', st_ph: ['Bis zum Start', 'Im Betrieb'], st_cols: ['Schritt', 'Was passiert', 'Dauer', 'Preis'],
      st_rows: [
        ['Fit-Check', 'Ein Gespräch über Ihre Eckdaten: Branche, Umsatz, ERP und Vertrieb. Danach ein Vorschlag mit Umfang.', '1 bis 2 Wochen', 'Kostenlos', ''],
        ['Potenzialanalyse', 'Aus einem lesenden Datenauszug rechnen wir in Euro, was heute verloren geht. Ergebnis: Ausgangslage und Business Case.', '3 Wochen', '{assess.eur}', 'voll angerechnet auf den Pilot'],
        ['Pilot', 'Eine Produktfamilie, ein Team, ein Land. Erfolgskriterien vorher schriftlich, danach entscheiden Sie.', '30 Tage', 'ab {pilot.eur}', 'zu 100 % angerechnet auf Jahr 1'],
        ['Einführung', 'Volle Anbindung an ERP, CRM und Postfach im ersten Land, alle Produktfamilien, Schulung Ihres Teams.', '2 bis 3 Monate', '{setup.eur}', 'einmalig'],
        ['Lizenz', 'Betrieb, Support und Updates. Bei jeder Verlängerung messen wir den Wert neu.', 'jährlich', '{base.eur} + {share}', 'Basis plus Anteil am gemessenen Wert'],
        ['Erweiterung', 'Jedes weitere Land oder jede weitere Gesellschaft mit eigenem ERP.', 'je Land', '+ {extra.eur} pro Jahr', 'dazu {setupx.eur} einmalig']
      ],
      st_note: 'Alle Preise netto zzgl. MwSt. Ihren Wert und Ihre Lizenz rechnen Sie im Business Case oben.',
      faq_eyebrow: 'Fragen und Antworten', faq_h: 'Was Sie über DemandMatch<br><span class="mute">wissen sollten.</span>',
      faq: [
        ['Was ist DemandMatch?', 'DemandMatch ist Software für den B2B-Handel. Sie gleicht Ihren Bestand automatisch mit dem Bedarf Ihrer Kunden ab: Zu jeder Anfrage aus E-Mail, Telefon oder CRM findet sie das passende Material, das Lager und die Marge und bereitet das Angebot vor. Umgekehrt findet sie für Überbestand und Ware im Zulauf die Kunden, die genau das kaufen. Ihr Vertrieb prüft und gibt frei.'],
        ['Für wen ist DemandMatch gemacht?', 'Für Distributoren und Großhändler von Chemie, Kunststoffen und Industriebedarf mit mindestens 1 Mrd. € Jahresumsatz, vor allem für Vertriebsleitung, Außendienst und Innendienst, die viele Anfragen und viel Bestand zusammenbringen müssen.'],
        ['Was bringt DemandMatch dem Vertrieb?', 'Mehr Umsatz, weil keine Anfrage liegen bleibt und kein Kunde vergessen wird. Bessere Marge, weil jedes Angebot mit Fracht, Lager und Ihren Preisregeln rechnet und liegende Ware verkauft statt abgeschrieben wird. Und weniger Handarbeit: Lesen, Abgleichen und Angebot schreiben laufen automatisch.'],
        ['Warum ist der Preis fair?', 'Weil er dem Wert folgt, den wir gemeinsam messen. Vor dem Pilot halten beide Seiten schriftlich fest, wie es heute läuft und wie wir rechnen. Es zählt nur der vorsichtige Fall, frei werdende Zeit nie. Der Preis steht für ein Jahr fest, im ersten Jahr zählt der halbe Wert, weil der Anlauf Zeit braucht. Bei jeder Verlängerung messen wir neu: steigt der Wert, steigt der Anteil mit, sinkt er, sinkt Ihre Lizenz, nie unter die Basis. Und die Lizenz ist nie höher als ein Drittel des Werts, Sie behalten also immer mindestens das Dreifache.'],
        ['Welchen ROI kann ein Distributor mit 1 Mrd. € Umsatz erwarten?', 'Bei 1,2 Mrd. € Umsatz und 12 % Bruttomarge rechnen wir mit 2,4 Mio. € (vorsichtig) bis 6,4 Mio. € (erwartet) pro Jahr aus mehr Umsatz, besserer Marge und früher verkauftem Bestand. Die Lizenz rechnet nur mit dem vorsichtigen Fall: rund 446.000 € pro Jahr ab dem zweiten Jahr. Mit Einrichtung und Eigenaufwand kostet das erste Jahr rund 360.000 € und amortisiert sich nach etwa 1,3 bis 3,6 Monaten. Frei werdende Vertriebszeit kommt dazu. Mit dem Rechner auf dieser Seite lassen sich alle Annahmen anpassen. In den ROI geht nur Geld ein, das wirklich ankommt; frei werdende Zeit zeigen wir daneben und rechnen sie nur, wenn Sie das wollen.'],
        ['Was kostet DemandMatch?', 'Der Fit-Check ist kostenlos. Die Potenzialanalyse kostet {assess.eur}, der Pilot über 30 Tage ab {pilot.eur}, je nach Umfang. Jeder bezahlte Schritt wird auf den nächsten angerechnet: die Potenzialanalyse voll auf den Pilot, der Pilot zu 100 % auf das erste Lizenzjahr, wenn Sie innerhalb von 30 Tagen nach der Auswertung unterschreiben. Die Lizenz folgt einer offenen Formel: eine Basis von {base.eur} pro Jahr für die erste Gesellschaft mit ihrem ERP ({extra.eur} für jede weitere) plus {share} des Werts pro Jahr, den wir in Potenzialanalyse und Pilot gemeinsam mit Ihren Daten messen, und zwar nur im vorsichtigen Fall. Sie ist nie höher als ein Drittel dieses Werts, Sie behalten also immer mindestens das Dreifache. Dazu einmalig {setup.eur} für die Einrichtung ({setupx.eur} je weitere Gesellschaft). Alle Preise netto zzgl. MwSt. In den USA: {assess.usd}, ab {pilot.usd}, Basis {base.usd} ({extra.usd} je weitere Gesellschaft), Einrichtung {setup.usd} ({setupx.usd}), zzgl. Sales Tax.'],
        ['Mit welchen Systemen arbeitet DemandMatch?', 'DemandMatch liest aus den Systemen, die Sie schon nutzen: ERP wie SAP, Oracle, Odoo oder DATEV, CRM wie HubSpot, das Postfach (Outlook, Gmail) und Messenger wie WhatsApp oder Slack. Nichts wird ersetzt, es gibt keinen Systemwechsel.'],
        ['Schickt DemandMatch selbst Angebote an Kunden?', 'Nein. DemandMatch bereitet vor, ein Mensch entscheidet. Kein Angebot und keine E-Mail geht raus, bevor Ihr Vertrieb es gesehen und freigegeben hat.'],
        ['Was passiert mit unseren Daten?', 'Kein Systemwechsel, kein Großprojekt. DemandMatch greift nur lesend auf ERP, CRM und Postfach zu und ändert dort nichts. Ihre Daten bleiben, wo sie sind. Anbindung und Zugriffsrechte legen wir gemeinsam mit Ihrer IT fest.'],
        ['Wie fängt man an?', 'Mit einem kostenlosen Fit-Check: Sie schicken uns vorab ein paar Eckdaten (Branche, Umsatz, ERP, Größe des Vertriebsteams), damit wir nur sprechen, wo es passt. Dann eine Potenzialanalyse auf den Daten eines Bereichs und ein Pilot von 30 Tagen auf Ihren echten Daten, für eine Produktfamilie und ein Team, mit vorab schriftlich vereinbarten Erfolgskriterien. Woche 1: lesend verbinden. Woche 2: Ihre echten Anfragen gegen Ihren echten Bestand abgleichen, mit Ihren Regeln zu Marge und Kunden. Woche 3 und 4: Ihr Team arbeitet damit, und wir messen gemeinsam, was es bringt.'],
        ['Wer steht hinter DemandMatch?', 'DemandMatch wurde in Berlin von Bing Cai (CEO, Staff Forward Deployed Engineer) und Richard von Waldow (GTM, Enterprise Partnerships) gegründet. Kontakt: hello@demandmatch.io.']
      ],
      meta_desc: 'Exponentielles Wachstum bei Umsatz und Marge: DemandMatch gleicht Ihren Bestand automatisch mit dem Bedarf Ihrer Kunden ab. Software für Distributoren von Chemie, Kunststoffen und Industriebedarf ab 1 Mrd. € Umsatz.',
      roi_eyebrow: 'Business Case', roi_h: 'Rechnen Sie selbst.<br><span class="mute">Mit Ihren Zahlen, nicht mit unseren.</span>',
      roi_sub: 'Jede Annahme ist sichtbar und verstellbar. In den ROI geht nur Geld ein, das wirklich ankommt. Frei werdende Zeit zeigen wir daneben, gerechnet wird sie nur, wenn Sie es wollen.',
      roi_presets: ['Vorsichtig', 'Erwartet', 'Ihre Zahlen'], roi_presets_label: 'Annahmen',
      roi_g1: 'Ihr Unternehmen', roi_g2: 'Wirkung von DemandMatch', roi_g3: 'Kosten',
      roi_rev: 'Jahresumsatz', roi_gm: 'Bruttomarge', roi_stock: 'Lagerbestand, in % vom Umsatz', roi_people: 'Mitarbeitende in Vertrieb und Innendienst', roi_pcost: 'Kosten pro Person und Jahr',
      roi_scope: 'Anteil des Geschäfts mit DemandMatch', roi_scope_h: 'Für einen einzelnen Bereich verkleinern, zum Beispiel 25 %.',
      roi_sales: 'Mehr Umsatz aus Anfragen, die heute verloren gehen', roi_margin: 'Margenplus auf den Umsatz im Umfang', roi_freed: 'Anteil des Bestands, der früher verkauft wird', roi_hold: 'Lagerhaltungskosten pro Jahr', roi_hold_h: 'In % vom Bestandswert: Kapital, Lager, Versicherung, Schwund.', roi_time: 'Frei werdende Vertriebszeit',
      roi_days: 'Eigener Projektaufwand', roi_days_h: 'Personentage Ihres Teams im ersten Jahr, zu je 800 €.',
      roi_co: 'Angebundene Gesellschaften', roi_co_h: 'Gesellschaften oder Länder mit eigenem ERP. Jede weitere erhöht die Basis.',
      roi_pts: 'Pp.', roi_days_u: 'Tage', roi_people_u: 'Personen', roi_of_stock: 'vom Bestand',
      roi_memo: 'Business Case', roi_memo_rev: '{r} Umsatz', roi_memo_scope: '{x} im Umfang', roi_months_in: 'Monaten',
      roi_verdict: 'Amortisiert in <b>{p}</b>. Über drei Jahre <b>{v}</b> Wert für <b>{c}</b> Kosten, ein ROI von <b>{r}</b>.',
      roi_verdict_late: 'Amortisiert erst nach dem dritten Jahr. Über drei Jahre <b>{v}</b> Wert für <b>{c}</b> Kosten, ein ROI von <b>{r}</b>.',
      roi_payback: 'Amortisation', roi_months: 'Monate', roi_never: 'über 36 Monate', roi_roi: 'ROI über 3 Jahre', roi_roi_s: '{v} Wert für {c} Kosten',
      roi_value: 'Wert pro Jahr', roi_value_s: 'ab Jahr 2, im ersten Jahr die Hälfte', roi_fee: 'Ihre Lizenz pro Jahr', roi_fee_s: 'Basis {b} + {p} von {v}, ab Jahr 2',
      roi_fee_cap: 'auf ein Drittel von {v} begrenzt, ab Jahr 2', roi_fee_fit: 'nur die Basis: bei diesem Wert raten wir noch ab',
      roi_split: 'So teilt sich der Wert, ab Jahr 2', roi_split_l: ['Sie behalten', 'DemandMatch'],
      roi_split_s: 'Die Lizenz rechnet nur mit dem vorsichtigen Fall. Alles darüber behalten Sie.',
      roi_levers: 'Woher der Wert kommt', roi_l: ['Rohertrag aus gewonnenen Anfragen', 'Margenplus', 'Geringere Lagerkosten'],
      roi_cap: 'Frei werdende Kapazität', roi_cap_s: '≈ {f} Vollzeitstellen, Wert {v} pro Jahr', roi_cap_in: 'In den ROI einrechnen',
      roi_years: ['Jahr 1', 'Jahr 2', 'Jahr 3'], roi_t_val: 'Wert', roi_t_cost: 'Kosten', roi_t_cum: 'Kumuliert netto',
      roi_cost_l: 'Lizenz im ersten Jahr {l1}, danach {l} · Einrichtung {i} · Eigenaufwand {d}. Der Pilot wird voll angerechnet.',
      roi_link: 'Link mit meinen Zahlen kopieren', roi_copied: 'Link kopiert', roi_print: 'Als PDF drucken',
      roi_note: 'Eine Schätzung, kein Versprechen. In der Potenzialanalyse und im Pilot messen wir genau diese Hebel mit Ihren eigenen Daten.',
      roi_how: 'So rechnen wir',
      roi_formulas: [
        'Rohertrag aus gewonnenen Anfragen = Umsatz × zusätzlicher Umsatz in % × Bruttomarge.',
        'Margenplus = Umsatz × Prozentpunkte Margenplus.',
        'Geringere Lagerkosten = Umsatz × Lagerbestand in % × früher verkaufter Anteil × Lagerhaltungskosten. Das dabei frei werdende Kapital und vermiedene Abschreibungen rechnen wir nicht mit.',
        'Wert pro Jahr = (Rohertrag aus gewonnenen Anfragen + Margenplus + geringere Lagerkosten) × Anteil des Geschäfts mit DemandMatch.',
        'Frei werdende Kapazität = Mitarbeitende × frei werdende Zeit × Kosten pro Person. Sie zählt nur mit, wenn Sie sie einrechnen.',
        'Jahr 1 bringt 50 % des Werts (Anlauf), Jahr 2 und 3 je 100 %.',
        'Lizenz pro Jahr = Basis ({base.eur} für die erste Gesellschaft, {extra.eur} je weitere) + {share} des vorsichtigen Werts, höchstens ein Drittel dieses Werts. Liegen Ihre eigenen Annahmen unter dem vorsichtigen Fall, gelten Ihre. Frei werdende Kapazität zählt nie.',
        'Im ersten Jahr zählt für die Lizenz der halbe Wert, wie beim Anlauf. Einrichtung einmalig {setup.eur}, {setupx.eur} je weitere Gesellschaft.',
        'Kosten Jahr 1 = Lizenz Jahr 1 + Einrichtung + Eigenaufwand (Personentage × 800 €). Jahr 2 und 3 = Lizenz. Der Pilot wird auf Jahr 1 angerechnet.',
        'ROI über 3 Jahre = (Wert über 3 Jahre − Kosten über 3 Jahre) ÷ Kosten über 3 Jahre. Amortisation = der Monat, in dem der kumulierte Wert die kumulierten Kosten übersteigt.'
      ],
      roi_static: 'Beispiel für einen Distributor mit 1,2 Mrd. € Umsatz, 12 % Bruttomarge, 12 % Lagerbestand und 400 Personen im Vertrieb. Vorsichtig (0,5 % Umsatz, 0,1 Prozentpunkte, 3,5 % des Bestands): 2,4 Mio. € pro Jahr. Darauf rechnet die Lizenz: 90.000 € Basis plus 15 % von 2,4 Mio. €, rund 446.000 € pro Jahr ab dem zweiten Jahr, im ersten Jahr rund 268.000 €. Mit Einrichtung (60.000 €) und Eigenaufwand (32.000 €) kostet das erste Jahr rund 360.000 €. Amortisation nach etwa 3,6 Monaten, ROI über 3 Jahre etwa 370 %. Erwartet (1 % Umsatz, 0,3 Prozentpunkte, 10,5 % des Bestands): 6,4 Mio. € pro Jahr bei derselben Lizenz, Amortisation nach etwa 1,3 Monaten, ROI über 3 Jahre etwa 1.180 %. Sie behalten 81 bis 93 % des Werts. Dazu frei werdende Zeit von 10 bis 20 %, das sind 40 bis 80 Vollzeitstellen, nicht eingerechnet.',
      pr_eyebrow: 'Preise', pr_h: 'Ein fairer Preis.<br><span class="mute">Er folgt dem Wert, den wir gemeinsam messen.</span>',
      pr_sub: 'Die ersten Schritte haben feste Preise, und jeder bezahlte Schritt wird auf den nächsten angerechnet. Die Lizenz folgt einer offenen Formel: eine Basis plus ein fester Anteil am Wert, den wir mit Ihren Daten messen.',
      pr_cur: 'Währung', pr_free: 'Kostenlos', pr_from: 'ab', pr_year: 'pro Jahr',
      pr_steps: [
        ['30 Minuten', 'Fit-Check', 'free', 'Ein Gespräch, nachdem Sie uns ein paar Eckdaten geschickt haben: Branche, Umsatz, ERP und Größe des Vertriebs. Wir arbeiten mit Unternehmen ab 1 Mrd. € Jahresumsatz, so sprechen wir nur, wo es passt.'],
        ['3 Wochen', 'Potenzialanalyse', 'assess', 'Auf den Daten eines Bereichs: wie viel Umsatz heute verloren geht, wie viel Bestand liegt und wie viel Marge offen bleibt, in Euro. Wird voll auf den Pilot angerechnet.'],
        ['30 Tage', 'Pilot', 'pilot', 'Eine Produktfamilie, ein Team, Erfolgskriterien vorher schriftlich. Der Preis hängt vom Umfang ab. Wird zu 100 % auf das erste Jahr angerechnet, wenn Sie innerhalb von 30 Tagen nach der Auswertung unterschreiben.'],
        ['Ab Jahr 1', 'Lizenz', 'license', 'Jährlich: eine Basis plus {share} des Werts, den Potenzialanalyse und Pilot gemessen haben, höchstens ein Drittel dieses Werts.']
      ],
      pr_m_h: 'So entsteht Ihre Lizenz',
      pr_m_formula: 'Basis + {share} des Werts, den wir gemeinsam messen. Höchstens ein Drittel davon.',
      pr_m_parts: [
        ['{base}', 'Basis pro Jahr', 'Für die erste Gesellschaft mit ihrem ERP: Betrieb, Anbindungen und Support. Jede weitere Gesellschaft {extra}.'],
        ['{share}', 'Anteil am Wert', 'Vom Wert pro Jahr, den Potenzialanalyse und Pilot mit Ihren Daten zeigen. Es zählt nur der vorsichtige Fall.'],
        ['⅓', 'Obergrenze', 'Die Lizenz ist nie höher als ein Drittel dieses Werts. Sie behalten immer mindestens das Dreifache.']
      ],
      pr_m_setup: 'Einrichtung einmalig {setup}, {setupx} für jede weitere Gesellschaft.',
      pr_r_h: 'Was den Preis fair macht',
      pr_rules: [
        ['Wir messen gemeinsam.', 'Vor dem Pilot halten wir schriftlich fest, wie es heute läuft, und wie wir rechnen. Beide Seiten unterschreiben. Gemessen wird mit Ihren Daten, in Ihren Systemen.'],
        ['Nur der vorsichtige Fall zählt.', 'Was darüber hinaus entsteht, behalten Sie. Frei werdende Zeit im Vertrieb geht nie in den Preis ein.'],
        ['Der Preis steht für ein Jahr fest.', 'Keine Abrechnung nach Monaten, kein Streit über Zuordnung, Ihr Budget ist planbar. Im ersten Jahr zählt der halbe Wert, weil der Anlauf Zeit braucht.'],
        ['Bei jeder Verlängerung messen wir neu.', 'Steigt der Wert, steigt der Anteil mit. Sinkt er, sinkt Ihre Lizenz, nie unter die Basis.'],
        ['Sie behalten mindestens das Dreifache.', 'Wäre die Lizenz höher als ein Drittel des Werts, kürzen wir sie. Reicht ein Drittel nicht für die Basis, sagen wir Ihnen im Fit-Check, dass es noch nicht passt.']
      ],
      pr_x_h: 'Beispiele mit vorsichtigen Annahmen',
      pr_x_cols: ['Umsatz im Umfang', 'Gesellschaften', 'Wert pro Jahr', 'Lizenz pro Jahr', 'Sie behalten'],
      pr_x_cap: 'auf ⅓ begrenzt',
      pr_x_note: 'Mit den vorsichtigen Annahmen des Business Case, ab dem zweiten Jahr. Ihre eigenen Zahlen rechnen Sie im Business Case oben.',
      pr_all: 'In jeder Lizenz: Abgleich in beide Richtungen, Angebote mit Marge, Fracht und Ihren Preisregeln, lesende Anbindung an ERP, CRM und Postfach, und nichts geht raus ohne Freigabe Ihres Teams.',
      pr_doc: 'Ihr Weg zu DemandMatch', pr_doc_credit: ['', 'voll angerechnet auf den Pilot', 'zu 100 % angerechnet auf Jahr 1', 'Basis pro Jahr plus {share} des gemessenen Werts'],
      pr_tax_eur: 'Alle Preise netto, zzgl. MwSt.', pr_tax_usd: 'Preise in US-Dollar für Kunden in den USA, zzgl. Sales Tax.',
      pr_terms: 'Jährliche Zahlung im Voraus, Mindestlaufzeit 12 Monate. Potenzialanalyse und Pilot werden voll angerechnet.',
      pr_cta: 'Fit-Check anfragen', pr_roi: 'Business Case rechnen',
      pr_est_rev: 'Ihr Jahresumsatz', pr_est_lic: 'Ihre Lizenz pro Jahr, geschätzt', pr_est_s: 'bei {v} Wert pro Jahr, vorsichtig gerechnet. Sie behalten {k}.',
      team: 'Gegründet in Berlin von', role_r: 'GTM, Enterprise Partnerships', role_b: 'CEO, Staff Forward Deployed Engineer',
      bio_b: 'Über 20 Jahre zwischen Geschäft und Code. Führte acht Geschäftsbereiche mit 500 Millionen Dollar GuV im Konsumgüterbereich (Nike, Macy\'s, Quirky), danach Aufbau und Leitung von Engineering-Teams bei BCG Digital Ventures und Policygenius in New York. NYU Stern.',
      bio_r: 'Baut KI-gestützte Vertriebsabläufe, die auf echten Vertriebssystemen laufen, mit einem Menschen, der jede kaufmännische Entscheidung freigibt. Erfahrung in digitaler Strategie (OMMAX), Financial Advisory (EY) und Data Science (Le Wagon). Bachelorarbeit über KI im deutschen Mittelstand. ESCP.',
      end_h: 'Der nächste Auftrag<br><span class="mute">liegt schon in Ihrem Postfach.</span>', end_try: 'Zurück zum Produkt',
      foot_tag: 'Bestand und Bedarf, automatisch abgeglichen. Für den B2B-Handel.', f_product: 'Produkt', f_company: 'Unternehmen', f_legal: 'Rechtliches',
      imprint: 'Impressum', privacy: 'Datenschutz', foot_note: 'Alle Daten in der Demo sind Beispieldaten.'
      /* the sales page (vertrieb/, en/sales/): for heads of sales and account executives */,
      s_title: "DemandMatch für den Vertrieb: das Monatsziel früher knacken",
      s_meta_desc: "Für Vertriebsleitung und Account Executives im B2B-Handel: DemandMatch liest jede Anfrage, findet Material, Lager und Preis und bereitet das Angebot vor. Sie geben frei und verkaufen.",
      s_nav: "Für den Vertrieb",
      s_link: "vertrieb/",
      s_try_sales: "Für den Vertrieb: Ihr Tag mit DemandMatch",
      s_nav_day: "Ihr Tag",
      s_nav_roles: "Ihre Rolle",
      s_nav_faq: "Fragen",
      s_mail_subject: "DemandMatch: Fit-Check für den Vertrieb",
      s_h1: "Ihr Vertrieb verkauft, statt zu suchen.",
      s_h1b: "Mehr Umsatz, bessere Marge.",
      s_lead: "DemandMatch bringt Anfragen und Bestand zusammen. Das Angebot ist vorbereitet, Sie geben nur frei.",
      s_tag: "SOFTWARE FÜR DEN VERTRIEB IM B2B-HANDEL",
      s_cta_video: "Video ansehen, 1 Minute",
      s_nav_video: "Video",
      s_nav_product: "Produkt",
      s_nav_before: "Was es ist",
      s_nav_value: "Was es bringt",
      s_chapters: [["#product", "Geführte Demo"], ["#video", "In einer Minute erklärt"], ["#day", "Der Vertriebsalltag"], ["#requests", "Jede Art von Anfrage"], ["#trust", "Freigabe und Preisregeln"], ["#value", "Nutzen je Rolle"]], s_ch0: "Was ist DemandMatch",
      s_sy_h: "Ein Arbeitsplatz für Ihren Vertrieb.<br><span class=\"mute\">Statt zehn offener Programme.</span>",
      s_sy_sub: "Outlook, WhatsApp, Teams, Excel, Datenblätter, SAP und das CRM: DemandMatch liest aus allen und bündelt alles in einer Liste. Nichts wird ersetzt.",
      s_sy_off: "Heute: jede Anfrage heißt sechs Programme.",
      s_sy_on: "Mit DemandMatch: eine Liste, jede Anfrage schon geprüft.",
      s_to_product: "Das Produkt im Detail",
      p_title: "DemandMatch: das Produkt zum Ausprobieren",
      p_meta_desc: "Die echte DemandMatch-Oberfläche mit Beispieldaten: Heute, Posteingang, Angebot, Pipeline und Fragen. Direkt im Browser, ohne Anmeldung.",
      p_nav: "Das Produkt",
      p_back: "Zurück zur Vertriebsseite",
      p_h1: "Probieren Sie unser Produkt aus.",
      s_try_note: "Beispieldaten. Direkt im Browser, ohne Anmeldung.",
      p_end_h: "Mit Ihren eigenen Daten <span class=\"mute\">sieht es noch besser aus.</span>",
      p_end_p: "Im Fit-Check verbinden wir einen Ausschnitt Ihrer Anfragen und Ihres Bestands. Sie sehen Ihre eigene Liste für heute.",
      s_value_h: "Was es bringt.<br><span class=\"mute\">Für die Leitung und für jeden im Team.</span>",
      s_calc_sum: "Mit eigenen Zahlen rechnen",
      s_calc_hint: "Umsatz, Marge, Bestand: Jede Annahme ist sichtbar und verstellbar.",
      s_for: "Für Head of Sales und Vertriebsmitarbeiter im B2B-Großhandel.",
      s_board_h: "Heute zu erledigen",
      s_open: "{n} offen",
      s_board_label: "Beispiel: die Liste für heute",
      s_cols: ["Kunde", "Art", "Frist", "Wert", "Status"],
      s_rows: [["Novaform GmbH", "3 t PP 7032E3", "Angebot", "Heute, 12:00", "4.140 €", "prep"], ["Medplast", "Staffel 1, 3 und 5 t PE-HD", "Staffel", "Heute, 15:00", "7.100 €", "prep"], ["Hanse Closures", "24 t HDPE Lebensmittel", "Angebot", "Morgen", "33.600 €", "prep"], ["Harzer Kunststoff", "20 t PP-Block", "Angebot", "Morgen", "26.200 €", "follow"], ["Weser Getränketechnik", "Abruf 12 t HDPE", "Abruf", "Donnerstag", "16.800 €", "prep"]],
      s_prep: "Antwort vorbereitet",
      s_follow: "Nachfassen: Reservierung läuft ab",
      s_ok: "Freigeben",
      s_ok_done: "Entwurf in Outlook",
      s_board_foot: "Nach Frist, dann nach Wert sortiert. Nach der Freigabe liegt der Entwurf in Outlook, Sie senden ihn selbst. Beispieldaten.",
      s_why1: "Montag, 8 Uhr: 40 Anfragen im Postfach.",
      s_why2: "Jede heißt SAP, Excel, Preisliste, Frachttabelle.",
      s_why3: "Das Nachfassen rutscht. Die Ware altert im Lager.",
      s_why4: "Und Freitag ist Monatsende.",
      s_day_h: "Ein Tag im Großhandel ist voll.<br><span class=\"mute\">Und nur wenig davon sind Preise.</span>",
      s_day: [["07:30", "Die Liste steht.", "Jede Anfrage ist gelesen, der Bestand geprüft, die Antwort vorbereitet. Nach Frist und Wert sortiert."], ["08:15", "Lesen. Freigeben. Weiter.", "Mail, Angebot und Prüfung auf einem Bildschirm. Nach der Freigabe liegt der Entwurf in Outlook."], ["10:00", "Ware findet ihre Kunden.", "Partien, die lange liegen, mit den Kunden, die genau das kaufen. Haken setzen, freigeben."], ["13:30", "Nichts rutscht durch.", "Das Nachfassen steht oben, mit fertigem Entwurf. Was unklar ist, kommt mit dem Grund auf die Liste."], ["15:00", "Raus zum Kunden.", "Der Nachmittag gehört den Gesprächen, die Aufträge bringen."]],
      // 03 the day (Richard 2026-12-02: "the day is busy, nicht nur Preise, auch COA, CRM ... Großhandelsthemen"): a full
      // wholesale day in five slots; [icon, tag, task, what DemandMatch prepared] or, without the last, it stays with you
      s_busy: [["07:30", [["currency-eur", "PREIS", "Preisanfrage PA6 GF30, 5 t", "Staffel gerechnet"], ["certificate", "COA", "Analysenzertifikat zu Lieferung 4471", "Zertifikat angehängt"], ["shield-check", "SDB", "Sicherheitsdatenblatt angefragt", "Aktuelle Fassung beigelegt"], ["receipt", "AUFTRAG", "Bestellung als PDF", "Auftrag in SAP vorerfasst"]]],
        ["09:00", [["truck", "TERMIN", "Wann kommt die Ware?", "Termin aus SAP und Spedition"], ["arrows-clockwise", "ABRUF", "Rahmenabruf 20 t PP", "Abruf angelegt"], ["phone", "CRM", "Notiz nach dem Anruf", "Ins CRM geschrieben"], ["swap", "ALTERNATIVE", "Type nicht lieferbar", "Gleichwertige Type gefunden"]]],
        ["11:00", [["flask", "MUSTER", "Muster 25 kg für Versuch", "Muster und Lieferschein bereit"], ["trend-up", "HERSTELLER", "Preiserhöhung +80 €/t", "Offene Angebote neu bepreist"], ["package", "LAGER", "HDPE liegt seit 9 Wochen", "3 passende Kunden gefunden"], ["handshake", "VERHANDLUNG", "Rahmenvertrag 2027"]]],
        ["13:30", [["hourglass-medium", "RESERVIERUNG", "Reservierung läuft morgen ab", "Nachfassen entworfen"], ["globe", "ZOLL", "Ursprungszeugnis für Export", "Dokument angehängt"], ["credit-card", "KREDIT", "Kreditlimit fast erreicht", "Buchhaltung informiert"], ["warning", "REKLAMATION", "Feuchte Ware, Kunde verärgert"]]],
        ["15:00", [["map-pin", "BESUCH", "Kundenbesuch Bodensee"], ["envelope-simple", "NACHFASSEN", "Angebot von Montag", "Entwurf liegt in Outlook"], ["notebook", "BERICHT", "Wochenbericht im CRM", "Automatisch gefüllt"], ["user-plus", "NEUKUNDE", "Neuen Kunden gewinnen"]]]],
      s_ch_fold: "Abschnitt ein- oder ausklappen",
      s_busy_dm: "Bereitet DemandMatch vor", s_busy_you: "Bleibt bei Ihnen",
      s_busy_sum: "{a} Aufgaben an einem Tag. {b} bereitet DemandMatch vor. {c} bleiben bei Ihnen.",
      s_busy_go: "DemandMatch arbeiten lassen", s_busy_again: "Noch einmal",
      s_d1_ui: [["31", "Antwort vorbereitet"], ["6", "Nachfassen"], ["4", "Braucht einen Blick"]],
      s_d2_ui_h: "Prüfung vor Versand",
      s_d2_ui: ["Preis aus Ihrer Staffel", "Fracht nach Lüdenscheid", "Marge im Band", "Anrede: Sie"],
      s_d2_ok: "Alle Zahlen und Regeln geprüft.",
      s_d3_lot: "HDPE Lebensmittel",
      s_d3_kind: "Liegt lange",
      s_d3_free: "40 t frei",
      s_d3_ui: [["Hanse Closures", "Nächste Bestellung in 6 Tagen erwartet", "Übliche Menge 24 t"], ["Weser Getränketechnik", "Kauft eine gleichwertige Type", "Übliche Menge 12 t"]],
      s_d3_btn: "Angebote vorbereiten (2)",
      s_d4_ui: [["Nachfassen: Reservierung läuft ab", "Harzer Kunststoff · 20 t PP-Block"], ["Braucht einen Blick", "Menge fehlt oder ist widersprüchlich"]],
      s_d5_ui: [["15:00", "Besuch bei Novaform"], ["16:30", "Erstgespräch, neuer Kunde"]],
      s_split_h: "Die Routine macht DemandMatch.<br><span class=\"mute\">Der Kunde bleibt bei Ihnen.</span>",
      s_auto_h: "Macht DemandMatch",
      s_auto: ["Anfragen lesen, aus E-Mail, Anhang und CRM", "Kunde, Lieferadresse und Type erkennen", "Bestand und Zulauf prüfen, die Ware reservieren", "Preis aus Band, Staffel oder Rahmenvertrag, mit Fracht", "Die Antwort schreiben, auf Deutsch oder Englisch, mit der richtigen Anrede", "Jede Zahl gegen das Angebot prüfen", "Ans Nachfassen erinnern"],
      s_you_h: "Bleibt bei Ihnen",
      s_you: ["Die Beziehung zum Kunden", "Die Freigabe: ohne Sie geht nichts raus", "Der Klick auf Senden, in Ihrem Outlook", "Verhandlung, Reklamation, das Telefonat", "Neue Kunden gewinnen"],
      s_trust_h: "Kein falscher Preis.<br><span class=\"mute\">Nicht beim wichtigsten Kunden.</span>",
      s_trust: [["Die KI schreibt Worte, keine Zahlen.", "Preise, Mengen, Lager und Wochen rechnet der Code aus Ihren Regeln. Die KI formuliert nur den Text drumherum."], ["Freigabe gesperrt, solange etwas nicht stimmt.", "Steht im Entwurf eine Zahl, die nicht im Angebot steht, oder ein Versprechen, das es nicht gibt, lässt er sich nicht freigeben. Der Grund steht daneben."], ["Marge unter dem Band? Dann entscheidet die Teamleitung.", "Unter dem Band geht die Freigabe an die Teamleitung, unter der Untergrenze an das Produktmanagement. Sie sehen sofort, wer freigeben muss."]],
      s_try_check: "Probieren Sie es aus: Ändern Sie eine Zahl im Entwurf.",
      s_of_msg: "Nachricht",
      s_of_from: "Sandra Brandt, Novaform GmbH",
      s_of_mail: "Guten Morgen Herr Weber, wir bräuchten 3 t PP 7032E3 bis KW 4 nach Lüdenscheid. Geht das? Viele Grüße, Sandra Brandt",
      s_of_reply: "Unsere Antwort",
      s_of_r_a: "Guten Tag Frau Brandt, gern liefern wir Ihnen 3 t PP 7032E3 aus unserem Lager Hamburg, in KW 4 nach Lüdenscheid, zu ",
      s_of_r_b: " frei Haus. Das Angebot hängt an. Freundliche Grüße, Thomas Weber",
      s_of_p: "1,38 €/kg",
      s_of_pw: "1,28 €/kg",
      s_of_dec: "Entscheidung",
      s_of_rows: [["Gesamtwert", "4.140 €"], ["Marge", "11,4 %"], ["Lager", "Hamburg, ab Lager"], ["Freigabe", "Vertrieb"]],
      s_of_chk: "Prüfung vor Versand",
      s_of_ok: "Alle Zahlen und Regeln geprüft.",
      s_of_bad: "Preis pro kg, der nicht im Angebot steht",
      s_of_blocked: "Freigabe gesperrt: Die Prüfung hat etwas gefunden.",
      s_of_break: "Zahl im Entwurf ändern",
      s_of_fix: "Zurücksetzen",
      s_roles_h: "Was Sie davon haben.<br><span class=\"mute\">Je nach Rolle.</span>",
      s_roles: [["chart-line-up", "Head of Sales", "Das Team trifft die Zahl, ohne dass Sie jeder Anfrage hinterherlaufen.", ["Keine Anfrage bleibt liegen: Jede steht mit Frist und Wert auf einer Liste.", "Ihre Preisregeln gelten für alle: Band, Staffel, Untergrenze, Freigabestufen.", "Knappe Ware wird nach Abrufen, Marge und Ankunft verteilt, als Vorschlag, den das Produktmanagement freigibt.", "Jeder Schritt wird protokolliert. Ein Schalter hält alles an."]], ["lightning", "Vertriebsmitarbeiter", "Mehr Angebote raus. Weniger Abende in Excel.", ["Jeden Morgen eine fertige Liste: vorbereitete Antworten und Nachfassen, nach Frist und Wert.", "Reine Preisanfragen kommen mit fertiger Staffel zurück.", "Fehlt etwas, sagt DemandMatch, was: „Kein Liefertermin genannt“, statt zu raten.", "Sie bleiben in Outlook: Der Entwurf liegt dort, Sie senden."]]],
      s_roles_ui: [[["Marge im Band", "Vertrieb"], ["Marge unter dem Band", "Teamleitung"], ["Unter der Untergrenze", "Produktmanagement"]], [["Medplast fragt nur den Preis an", "Staffel"], ["1 t", "1,49 €/kg"], ["3 t", "1,44 €/kg"], ["5 t", "1,42 €/kg"]]],
      s_nav_req: "Anfragen",
      s_req_tag: "EIN POSTFACH, 20 ARTEN VON ANFRAGEN",
      s_req_h: "Nicht nur Angebote.<br><span class=\"mute\">Alles, was im Vertriebspostfach landet.</span>",
      s_req_lead: "Die meisten Mails an den Vertrieb sind keine Angebotsanfragen. Es geht um ein Zertifikat, ein Datenblatt, einen Liefertermin, einen Preis für einen weiteren Lkw. DemandMatch erkennt, was der Kunde braucht, findet die Antwort in ERP, CRM und Dokumenten und bereitet sie vor.",
      s_req_att: [["Angebot_AN-2026-4738.pdf", "Frachttabelle 2026 · DAP Warschau", "Auftrag A-88412 · 3 Positionen", "Rahmenvertrag RV-07 · Rest 38 t", "Musterauftrag_M-1182.pdf"], ["CoA_Charge_4471.pdf", "TDS_PA6-GF30_DE.pdf", "SDB_PP-H-7032_DE.pdf", "Konformitaet_REACH_RoHS.pdf", "Ursprungszeugnis_EUR1.pdf"], ["ERP · 18 t lagernd, Zulauf KW 3", "Sendung DSV 4471 · Ankunft Do", "AB_A-88412.pdf", "AB_A-88412_neu.pdf", "Stammdaten · Oktabin 1.000 kg"], ["Entwurf · Nachfassen AN-4690", "CoA_Charge_4471.pdf", "PP-H 7035 · 42 t lagernd", "Rechnung_R-2026-1193.pdf", "CRM · Änderung zur Freigabe"]], s_req_att_k: "Anhang oder Quelle",
      s_req: [["Preise und Angebote", [["Preisanfrage", "Das Angebot mit Ihren Preisregeln, Fracht und Marge, bereit zum Versand."], ["Fracht und Incoterms", "Ein Preis DAP Warschau oder FCA Hamburg, aus Ihrer Frachttabelle."], ["Nachbestellung", "„Wie beim letzten Mal“: Positionen und Mengen des letzten Auftrags zum heutigen Preis."], ["Abruf aus dem Rahmenvertrag", "Prüft die Restmenge im Vertrag und bestätigt zum Vertragspreis."], ["Musteranfrage", "Ein Musterauftrag mit Charge, Menge und Lieferadresse, bereit zur Freigabe."]]], ["Dokumente", [["Analysenzertifikat (CoA)", "Findet das Zertifikat genau der gelieferten Charge und hängt es an."], ["Technisches Datenblatt", "Die aktuelle Version für die Type, die der Kunde meint."], ["Sicherheitsdatenblatt", "Das aktuelle SDB in der Sprache des Kunden."], ["Konformitätserklärungen", "REACH, RoHS, Lebensmittelkontakt, Halal oder Koscher: die passende Erklärung zum Produkt."], ["Ursprung und Zoll", "Lieferantenerklärung, Ursprungszeugnis und Zolltarifnummer."]]], ["Lieferung", [["Verfügbarkeit und Lieferzeit", "Bestand, Zulauf und Lieferzeit aus dem ERP, als ein Termin, mit dem der Kunde planen kann."], ["Wo ist meine Ware?", "Auftragsstatus, Spediteur und Ankunftstermin aus Auftrag und Versandpapieren."], ["Auftragsbestätigung", "Die Bestätigung mit Preisen, Mengen und Terminen, gegen die Bestellung geprüft."], ["Termin- oder Mengenänderung", "Prüft, ob der neue Termin geht, und bereitet die geänderte Bestätigung vor."], ["Verpackung und Verladung", "Sackware, Oktabin oder Silo, Palettierung, Ladegewicht: aus den Stammdaten."]]], ["Nach dem Verkauf", [["Nachfassen", "Ein Angebot ohne Antwort seit neun Tagen bekommt einen kurzen Entwurf zum Nachfassen."], ["Reklamation", "Erfasst sie mit Auftrag und Charge, hängt das CoA an und entwirft eine erste Antwort. Die Qualitätssicherung übernimmt."], ["Ersatztype", "Nicht auf Lager oder ausgelaufen: schlägt eine gleichwertige Type vor, die verfügbar ist."], ["Rechnungskopie", "Findet Rechnung oder Lieferschein im ERP und hängt sie an."], ["Neuer Kontakt, neue Adresse", "Bereitet die Änderung im CRM vor. Sie geben sie frei."]]]],
      s_req_note: "Jede Antwort ist ein Entwurf. Sie lesen ihn, ändern ihn bei Bedarf und schicken ihn selbst ab.",
      s_req_more: "Etwas anderes in Ihrem Postfach? Sagen Sie es uns im Fit-Check.",
      s_req_hint: "Wählen Sie eine Anfrage und sehen Sie, was DemandMatch vorbereitet.",
      s_faq_h: "Fragen aus dem Vertrieb.",
      s_faq: [["Schickt DemandMatch E-Mails von selbst?", "Nein. DemandMatch bereitet Angebote und Antworten vor. Nach Ihrer Freigabe liegt der Entwurf in Outlook, und Sie schicken ihn selbst ab."], ["Ersetzt DemandMatch meinen Job?", "Nein. Es nimmt Ihnen das Suchen, Rechnen und Abtippen ab. Die Kunden, die Verhandlung und die Entscheidung bleiben bei Ihnen."], ["Was, wenn es eine Anfrage falsch versteht?", "Ist DemandMatch unsicher, rät es nicht. Die Anfrage landet unter „Braucht einen Blick“, mit dem Grund in Worten. Und jede Zahl im Entwurf wird gegen das Angebot geprüft, bevor Sie freigeben können."], ["Muss ich ein neues System lernen?", "Kaum. Sie arbeiten mit einer Liste für heute und senden aus Ihrem Outlook. SAP und CRM bleiben, wie sie sind. DemandMatch liest dort nur."], ["Gelten unsere Preisregeln?", "Ja. Die Preise kommen aus Ihren Regeln: Preisband, Staffel, Rahmenvertrag, dazu die Fracht zur Lieferadresse. Liegt die Marge darunter, entscheidet die Teamleitung oder das Produktmanagement."], ["Wie fangen wir an?", "Mit einem kostenlosen Fit-Check. Danach folgen eine Potenzialanalyse und ein Pilot von 30 Tagen auf Ihren echten Daten, für eine Produktfamilie und ein Team. In Woche 3 und 4 arbeitet Ihr Team damit."]],
      s_end_h: "Zeigen Sie es Ihrem Team.<br><span class=\"mute\">Fit-Check anfragen oder gleich ausprobieren.</span>",
      s_end_cfo: "Für die Geschäftsführung: der Business Case",
      s_film_label: "Film: ein Vormittag im Vertrieb, erst von Hand, dann mit DemandMatch", s_film_pause: "Film anhalten", s_film_play: "Film abspielen",
      menu_open: "Menü öffnen", menu_close: "Menü schließen", menu_label: "Menü",
      rail_label: "Abschnitte", roi_more: "Alle 13 Annahmen anpassen", roi_less: "Weniger Annahmen zeigen", s_show_all: "Alle {n} zeigen", rail_go: "Zu Karte {n}"
    },
    en: {
      title: 'DemandMatch · Enable exponential sales and margin growth',
      skip: 'Skip to content', nav_value: 'Value', nav_faq: 'FAQ', nav_pricing: 'Pricing', nav_roi: 'Business case', nav_product: 'Product', nav_why: 'Why', nav_how: 'How it works', nav_pilot: 'Pilot',
      cta: 'Book a fit check', cta_try: 'Try the product', mail_subject: 'DemandMatch: fit check',
      fc_h: 'Book a fit check', fc_lead: 'Free, 30 minutes. A few key facts first, so we only talk where it fits. Takes about a minute.',
      fc_name: 'Name', fc_email: 'Work email', fc_company: 'Company', fc_role: 'Your role', fc_opt: 'optional',
      fc_ind: 'Industry', fc_ind_o: ['Chemicals', 'Plastics', 'Metals', 'Industrial goods', 'Food ingredients', 'Other'],
      fc_rev: 'Annual revenue', fc_rev_o: ['Under €1bn', '€1 to 5bn', '€5 to 20bn', 'Over €20bn'],
      fc_erp: 'ERP', fc_erp_o: ['SAP S/4HANA', 'SAP ECC', 'Microsoft Dynamics', 'Oracle', 'Infor', 'Other'],
      fc_team: 'People in sales', fc_team_o: ['Under 50', '50 to 200', '200 to 500', 'Over 500'],
      fc_msg: 'Anything we should know?', fc_msg_ph: 'For example: which product family, which country first, where it gets stuck today',
      fc_send: 'Send request', fc_privacy: 'We only use your details to prepare the call.', fc_close: 'Close',
      fc_mail_h: 'Almost there.', fc_mail_p: 'Your email app has opened with everything filled in. Just press send.',
      fc_mail_alt: 'Nothing opened? Copy the details and write to', fc_copy: 'Copy details', fc_copied: 'Copied',
      fc_ok_h: 'Thank you, we will be in touch.', fc_ok_p: 'Your request has reached us. We will suggest a time for the fit check.',
      fc_err: 'That did not work. Please write to us directly at', fc_subject: 'Fit check', fc_body: 'Fit check request',
      in_tag: 'VIDEO · 1 MINUTE', in_h: 'One minute<br><span class="mute">from the people behind it.</span>', in_p: 'Bing and Richard on the problem we solve, how DemandMatch solves it, and how a fit check works.', in_soon: 'Video coming soon', in_play: 'Play the video',
      fc_tag: 'FIT CHECK · 30 MIN', fc_tag_mail: 'ONE STEP LEFT', fc_tag_ok: 'RECEIVED',
      h1: 'Enable exponential sales and margin growth.',
      lead: 'DemandMatch matches your inventory with your customers\' demand, automatically.',
      for: 'For chemical, plastics and industrial distributors with $1bn+ revenue.',
      cta_see: 'See how it looks',
      both_eyebrow: 'Both ways', both_h: 'Demand finds stock.<br><span class="mute">Stock finds demand.</span>',
      b1_k: 'When a request comes in', b1_h: 'The request finds the right stock.', b1_p: 'From every email and call: which material, from which warehouse, at what margin. In minutes, not hours.',
      b2_k: 'When stock sits', b2_h: 'The stock finds its customers.', b2_p: 'Overstock and inbound goods go to the customers who buy exactly that, before they age or get written off.',
      b2_lot: 'HDPE food grade', b2_free: '40 t free', b2_r1: 'Buys HDPE every 3 weeks', b2_r2: 'Same grade last spring', b2_foot: 'Two messages waiting for approval',
      v_eyebrow: 'What it brings', v_h: 'More sales, better margin.<br><span class="mute">And a sales team that sells instead of searching.</span>',
      o1_h: 'More sales', o1_p: 'No request is left waiting, no customer forgotten. Every opportunity arrives as a finished offer.',
      o2_h: 'Better margin', o2_p: 'Every offer accounts for freight, storage and your pricing rules. And stock that sits gets sold instead of written off.',
      o2_ui: 'Offer checked', o2_r1: 'Price rule', o2_v1: 'Customer tier', o2_r2: 'Freight', o2_v2: 'Hamburg to Bremen', o2_r3: 'Stock', o2_v3: 'Oldest first', o2_r4: 'Margin', o2_v4: 'Above target',
      o3_h: 'Automated', o3_p: 'Reading, matching, writing the offer: it runs by itself, on the systems you already have. Your team only approves.',
      film_eyebrow: 'Before and after', film_h: 'A morning in sales.<br><span class="mute">First by hand, then with DemandMatch.</span>',
      t1_h: 'Read-only', t1_p: 'DemandMatch reads from ERP, CRM and inbox and changes nothing there.',
      t2_h: 'A person approves', t2_p: 'No offer and no email goes out before your sales team has seen it.',
      t3_h: 'Your data stays with you', t3_p: 'No migration, no copy of your systems. The data stays where it is.',
      t4_h: 'Agreed with your IT', t4_p: 'We set up the connection and access rights together with your IT.',
      works: 'Reads from the systems you already run',
      film_cap: 'Played with sample data.',
      sy_eyebrow: 'How it works',
      sy_h: 'Three systems.<br><span class="mute">One list.</span>',
      sy_lead: 'Today your sales team pulls context from Outlook, Excel, SAP and the CRM and reconciles it in their heads. DemandMatch reads from all of them and brings it together, from the first request to the order in SAP. Nothing is replaced.',
      try_eyebrow: 'Try it yourself', try_h: 'Try it yourself.<br><span class="mute">The real product, with sample data.</span>',
      try: 'Click to try it', full: 'Fullscreen', close_app: 'Close', try_dlg: 'Try DemandMatch, with sample data', tabs_label: 'Areas of the product',
      tabs: [
        ['today', 'sun-horizon', 'Today', 'Your workday, ordered by what brings revenue. Every task with its reason and source.'],
        ['inbox', 'tray', 'Inbox', 'Emails, calls and CRM entries, already read and captured as demand.'],
        ['offer', 'file-text', 'Offer', 'The offer is written, prices and margin checked. You look it over and approve.'],
        ['opps', 'chart-bar-horizontal', 'Pipeline', 'Every opportunity on one timeline, including the recurring ones from buying rhythm.'],
        ['gpt', 'chat-circle-text', 'Ask', 'Stock, prices, data sheets, alternatives. Ask, and the answer names its source.']
      ],
      why_eyebrow: 'The problem',
      why1: 'Requests wait in the inbox.', why2: 'Stock waits in the warehouse.', why3: 'In between, sales are lost.', why4: 'DemandMatch brings them together.',
      how_a: 'So we built a layer', how_b: 'that sits on top of your systems.',
      c1_h: 'Reads what is already there.', c1_p: 'ERP, CRM, inbox and phone. Read-only, no system change.',
      c1_ui: 'Connected sources', c1_mail: 'Inbox', c1_r1: 'Stock, prices', c1_r2: 'Customers, history', c1_r3: 'Requests', c1_r4: 'Messages',
      c2_h: 'Understands every request.', c2_p: 'Product, quantity, date and place, from every email and every call.',
      c2_mail: 'Hi Lena, for May we need <mark>3 t of PP 7032E3</mark> again, delivered by <mark>week 19</mark> to <mark>Bremen</mark>. Same price as last time?',
      k_prod: 'Product', k_qty: 'Quantity', k_date: 'Date', k_date_v: 'Week 19', k_to: 'Place',
      c3_h: 'Finds the right stock.', c3_p: 'Warehouse, inbound and alternatives, with margin and lead time.',
      c3_need: 'Need 3 t', c3_w1: 'Hamburg warehouse', c3_w1s: '4.2 t free · now', c3_fit: 'Fits', c3_w2: 'Inbound week 18', c3_w2s: '20 t · Rotterdam', c3_alt: 'Backup', c3_margin: 'Margin after freight',
      c4_h: 'And your team approves.', c4_p: 'Nothing goes out before a person has seen it.',
      c4_t1: 'Offer', c4_now: 'Now', c4_m1: 'Novaform: 3 t PP 7032E3 from Hamburg, 11.4 % margin. Ready to send.', c4_ok: 'Approve',
      c4_t2: 'Follow-up', c4_m2: 'Harzer Kunststoff has not replied for 9 days. A draft is ready.', c4_ok2: 'Send',
      c4_t3: 'Price scale', c4_m3: 'Medplast only asks for a price: a scale for 1, 3 and 5 t is prepared.', c4_ok3: 'Approve',
      c4_view: 'View', c4_sent: 'Sent',
      sp_eyebrow: 'The other way round',
      sp_h: 'Your stock finds<br><span class="mute">its customers by itself.</span>',
      sp_sub: 'Inbound goods nobody has bought yet. Surplus that has sat for weeks. DemandMatch sees which customers need exactly that, and prepares a personal message for each of them.',
      sp_lot_k: 'Not sold yet', sp_lot_h: 'Your product', sp_lot_t: 'Your stock', sp_lot_1: 'Inbound week 49 and Hamburg stock', sp_lot_2: 'Special price −€40/t until month end', sp_lot_3: 'Released by product management',
      sp_list_label: 'Customers who fit this stock',
      sp_rows: [
        ['Customer 1', 'fit', 'Buys this product regularly. The next order is due soon.', '', ''],
        ['Customer 2', 'fit', 'Ordered the same product before.', '', ''],
        ['Customer 3', 'maybe', 'Asked about it on the phone.', '', ''],
        ['Customer 4', 'no', 'Needs a different specification.', '', ''],
        ['Customer 5', 'no', 'This product does not fit.', '', '']
      ],
      sp_fit: 'Fits', sp_maybe: 'Maybe', sp_no: 'Left out',
      sp_sum_a: 'Your stock to 3 customers, 2 left out on purpose.', sp_sum_b: 'Three personal emails wait for approval.', sp_open: 'See it in the product',
      ge_h: 'Built for German companies.<br><span class="mute">Works council and data protection planned in.</span>',
      ge_items: [
        ['users-three', 'Works council', 'In Germany, software that shows what individual employees do needs the works council\'s agreement. We give you an information pack: which data DemandMatch uses, who sees what, and why. We plan 4 to 8 weeks for it, alongside the value assessment.'],
        ['shield-check', 'Data protection', 'A data processing agreement under Art. 28 GDPR, the details for your record of processing and, where needed, the documents for a data protection impact assessment. Where the data is processed is written into the contract. Your data protection officer has it all before the pilot.'],
        ['lock-key', 'IT security', 'We answer your security questionnaire and show that access is read-only. We set up accounts and rights with your IT and document every connection.'],
        ['envelope-simple', 'Inbox', 'We only read the mailboxes and folders you release, such as the sales inbox. If private use of email is allowed, we clear that first with data protection and the works council.'],
        ['map-pin', 'One country first', 'We start where your ERP already runs, usually Germany. Other countries and newly acquired companies follow, one at a time.'],
        ['stairs', 'Price in steps', 'The license grows with the scope: one country first, then the group. Each step fits your budget and your approvals, and the decision rests on measured numbers.']
      ],
      st_h: 'Every step, every price.', st_step: 'Step', st_ph: ['Getting started', 'Running'], st_cols: ['Step', 'What happens', 'Duration', 'Price'],
      st_rows: [
        ['Fit check', 'A call about your key facts: industry, revenue, ERP and sales team. Then a proposal with the scope.', '1 to 2 weeks', 'Free', ''],
        ['Value assessment', 'From a read-only data extract we calculate, in money, what is lost today. Result: the baseline and the business case.', '3 weeks', '{assess.eur}', 'credited in full to the pilot'],
        ['Pilot', 'One product family, one team, one country. Success criteria in writing upfront, then you decide.', '30 days', 'from {pilot.eur}', 'credited 100% to year one'],
        ['Implementation', 'Full connection to ERP, CRM and inbox in the first country, every product family, training for your team.', '2 to 3 months', '{setup.eur}', 'one-time'],
        ['License', 'Running, support and updates. At every renewal we measure the value again.', 'yearly', '{base.eur} + {share}', 'base plus a share of the measured value'],
        ['Expansion', 'Each further country or company with its own ERP.', 'per country', '+ {extra.eur} a year', 'plus {setupx.eur} one-time']
      ],
      st_note: 'All prices net, excl. VAT. In the US the same prices apply in dollars × 1.1, excl. sales tax. Work out your value and your license in the business case above.',
      faq_eyebrow: 'Questions and answers', faq_h: 'What you should know<br><span class="mute">about DemandMatch.</span>',
      faq: [
        ['What is DemandMatch?', 'DemandMatch is software for B2B distribution. It matches your inventory with your customers\' demand automatically: for every request from email, phone or CRM it finds the right material, warehouse and margin and prepares the offer. The other way round, it finds the customers who buy exactly what sits in overstock or arrives inbound. Your sales team reviews and approves.'],
        ['Who is DemandMatch for?', 'For distributors and wholesalers of chemicals, plastics and industrial goods with at least $1bn in annual revenue, above all for heads of sales, field sales and inside sales teams who have to bring many requests and a lot of stock together.'],
        ['What does DemandMatch bring to a sales team?', 'More sales, because no request is left waiting and no customer is forgotten. Better margin, because every offer accounts for freight, storage and your pricing rules, and stock that sits gets sold instead of written off. And less manual work: reading, matching and writing the offer run automatically.'],
        ['Why is the price fair?', 'Because it follows the value we measure together. Before the pilot both sides write down how things run today and how we calculate. Only the conservative case counts, freed time never does. The price is fixed for a year, and year one counts half the value, because the ramp-up takes time. At every renewal we measure again: if the value rises, the share rises with it; if it falls, your license falls too, never below the base. And the license is never more than a third of the value, so you always keep at least three times what you pay.'],
        ['What ROI can a distributor with €1bn revenue expect?', 'At €1.2bn revenue and 12% gross margin we expect €2.4m (conservative) to €6.4m (expected) a year from more sales, better margin and stock sold earlier. The license is priced on the conservative case only: about €446,000 a year from year two. With setup and own effort, year one costs about €360,000 and pays back in about 1.3 to 3.6 months. Freed sales time comes on top. The calculator on this page lets you adjust every assumption. Only money that actually arrives goes into the ROI; freed time is shown next to it and counted only if you choose to.'],
        ['How much does DemandMatch cost?', 'The fit check is free. The value assessment costs {assess.eur} and the 30-day pilot from {pilot.eur}, depending on scope. Every paid step is credited to the next one: the value assessment in full to the pilot, the pilot 100% to year one of the license if you sign within 30 days of the review. The license follows an open formula: a base of {base.eur} a year for the first company with its ERP ({extra.eur} for each further one) plus {share} of the annual value we measure together on your data in the value assessment and the pilot, in the conservative case only. It is never more than a third of that value, so you always keep at least three times what you pay. Setup is {setup.eur} one-time ({setupx.eur} for each further company). All prices net, excl. VAT. In the US: {assess.usd}, from {pilot.usd}, base {base.usd} ({extra.usd} for each further company), setup {setup.usd} ({setupx.usd}), excl. sales tax.'],
        ['Which systems does DemandMatch work with?', 'DemandMatch reads from the systems you already run: ERP such as SAP, Oracle, Odoo or DATEV, CRM such as HubSpot, the inbox (Outlook, Gmail) and messengers such as WhatsApp or Slack. Nothing is replaced and there is no system change.'],
        ['Does DemandMatch send offers to customers by itself?', 'No. DemandMatch prepares, a person decides. No offer and no email goes out before your sales team has seen and approved it.'],
        ['What happens to our data?', 'No system change, no big project. DemandMatch has read-only access to ERP, CRM and inbox and changes nothing there. Your data stays where it is. We set up the connection and access rights together with your IT.'],
        ['How do we get started?', 'With a free fit check: you send us a few facts first (industry, revenue, ERP, size of your sales team), so we only talk where it fits. Then a value assessment on one division\'s data and a 30-day pilot on your real data, for one product family and one team, with success criteria agreed in writing upfront. Week 1: connect read-only. Week 2: match your real requests against your real stock, with your rules on margin and customers. Weeks 3 and 4: your team works with it, and together we measure what it brings.'],
        ['Who is behind DemandMatch?', 'DemandMatch was founded in Berlin by Bing Cai (CEO, Staff Forward Deployed Engineer) and Richard von Waldow (GTM, Enterprise Partnerships). Contact: hello@demandmatch.io.']
      ],
      meta_desc: 'Enable exponential sales and margin growth: DemandMatch matches your inventory with your customers\' demand, automatically. Software for distributors of chemicals, plastics and industrial goods with $1bn+ in revenue.',
      // the preview when the home page is shared (WhatsApp, LinkedIn, iMessage): English on both language versions
      og_title: 'Enable exponential sales and margin growth', og_desc: 'DemandMatch matches your inventory with your customers\' demand, automatically.',
      roi_eyebrow: 'Business case', roi_h: 'Run the numbers yourself.<br><span class="mute">With your figures, not ours.</span>',
      roi_sub: 'Every assumption is visible and adjustable. Only money that actually arrives goes into the ROI. Freed time is shown next to it and counted only if you choose to.',
      roi_presets: ['Conservative', 'Expected', 'Your numbers'], roi_presets_label: 'Assumptions',
      roi_g1: 'Your company', roi_g2: 'Effect of DemandMatch', roi_g3: 'Cost',
      roi_rev: 'Annual revenue', roi_gm: 'Gross margin', roi_stock: 'Stock, as % of revenue', roi_people: 'People in sales and inside sales', roi_pcost: 'Cost per person per year',
      roi_scope: 'Share of the business run through DemandMatch', roi_scope_h: 'Lower it for a single division, for example 25%.',
      roi_sales: 'Extra revenue from requests lost today', roi_margin: 'Margin uplift on revenue in scope', roi_freed: 'Share of stock sold earlier', roi_hold: 'Holding cost of stock per year', roi_hold_h: 'As % of stock value: capital, storage, insurance, shrinkage.', roi_time: 'Sales time freed',
      roi_days: 'Your own project effort', roi_days_h: 'Days of your team\'s time in year one, at €800 each.',
      roi_co: 'Connected companies', roi_co_h: 'Companies or countries with their own ERP. Each further one raises the base.',
      roi_pts: 'pts', roi_days_u: 'days', roi_people_u: 'people', roi_of_stock: 'of stock',
      roi_memo: 'Business case', roi_memo_rev: '{r} revenue', roi_memo_scope: '{x} in scope', roi_months_in: 'months',
      roi_verdict: 'Pays for itself in <b>{p}</b>. Over three years, <b>{v}</b> of value for <b>{c}</b> of cost: a return of <b>{r}</b>.',
      roi_verdict_late: 'Does not pay back within three years. Over three years, <b>{v}</b> of value for <b>{c}</b> of cost: a return of <b>{r}</b>.',
      roi_payback: 'Payback', roi_months: 'months', roi_never: 'over 36 months', roi_roi: '3-year ROI', roi_roi_s: '{v} value for {c} cost',
      roi_value: 'Value per year', roi_value_s: 'from year 2, half in year 1', roi_fee: 'Your license per year', roi_fee_s: 'base {b} + {p} of {v}, from year 2',
      roi_fee_cap: 'capped at a third of {v}, from year 2', roi_fee_fit: 'base only: at this value we would advise against it for now',
      roi_split: 'How the value splits, from year 2', roi_split_l: ['You keep', 'DemandMatch'],
      roi_split_s: 'The license is priced on the conservative case only. Everything above it stays with you.',
      roi_levers: 'Where the value comes from', roi_l: ['Gross profit from captured requests', 'Margin uplift', 'Lower holding cost'],
      roi_cap: 'Freed capacity', roi_cap_s: '≈ {f} full-time people, worth {v} a year', roi_cap_in: 'Count it in the ROI',
      roi_years: ['Year 1', 'Year 2', 'Year 3'], roi_t_val: 'Value', roi_t_cost: 'Cost', roi_t_cum: 'Cumulative net',
      roi_cost_l: 'License {l1} in year one, then {l} · setup {i} · own effort {d}. The pilot is credited in full.',
      roi_link: 'Copy link with my numbers', roi_copied: 'Link copied', roi_print: 'Print as PDF',
      roi_note: 'An estimate, not a promise. In the value assessment and the pilot we measure exactly these levers on your own data.',
      roi_how: 'How we calculate',
      roi_formulas: [
        'Gross profit from captured requests = revenue × extra revenue % × gross margin.',
        'Margin uplift = revenue × margin points.',
        'Lower holding cost = revenue × stock % × share sold earlier × holding cost. The capital released and avoided write-downs are not counted.',
        'Value per year = (gross profit from captured requests + margin uplift + lower holding cost) × share of the business run through DemandMatch.',
        'Freed capacity = people × time freed × cost per person. It only counts if you include it.',
        'Year 1 brings 50% of the value (ramp-up), years 2 and 3 bring 100% each.',
        'License per year = base ({base.eur} for the first company, {extra.eur} for each further one) + {share} of the conservative value, at most a third of that value. If your own assumptions are below the conservative case, yours apply. Freed capacity never counts.',
        'In year one the license counts half the value, as the ramp-up does. Setup {setup.eur} one-time, {setupx.eur} for each further company.',
        'Cost in year 1 = year-one license + setup + own effort (days × €800). Years 2 and 3 = license. The pilot is credited to year 1.',
        '3-year ROI = (3-year value − 3-year cost) ÷ 3-year cost. Payback = the month in which cumulative value exceeds cumulative cost.'
      ],
      roi_static: 'Example for a distributor with €1.2bn revenue, 12% gross margin, stock at 12% of revenue and 400 people in sales. Conservative (0.5% revenue, 0.1 points, 3.5% of stock): €2.4m a year. The license is priced on that: €90,000 base plus 15% of €2.4m, about €446,000 a year from year two and about €268,000 in year one. With setup (€60,000) and own effort (€32,000), year one costs about €360,000. Payback after about 3.6 months, 3-year ROI about 370%. Expected (1% revenue, 0.3 points, 10.5% of stock): €6.4m a year with the same license, payback after about 1.3 months, 3-year ROI about 1,180%. You keep 81 to 93% of the value. On top, 10 to 20% of sales time freed, 40 to 80 full-time people, not counted.',
      pr_eyebrow: 'Pricing', pr_h: 'A fair price.<br><span class="mute">It follows the value we measure together.</span>',
      pr_sub: 'The first steps have fixed prices, and every paid step is credited to the next one. The license follows an open formula: a base plus a fixed share of the value we measure on your data.',
      pr_cur: 'Currency', pr_free: 'Free', pr_from: 'from', pr_year: 'per year',
      pr_steps: [
        ['30 minutes', 'Fit check', 'free', 'A call after you have sent us a few facts: industry, revenue, ERP and size of your sales team. We work with companies from $1bn in annual revenue, so we only talk where it fits.'],
        ['3 weeks', 'Value assessment', 'assess', 'On one division\'s data: how much revenue is lost today, how much stock sits idle and how much margin is left open, in money. Credited in full to the pilot.'],
        ['30 days', 'Pilot', 'pilot', 'One product family, one team, success criteria agreed in writing upfront. The price depends on scope. Credited 100% to year one if you sign within 30 days of the review.'],
        ['From year 1', 'License', 'license', 'Annual: a base plus {share} of the value measured in the value assessment and the pilot, at most a third of that value.']
      ],
      pr_m_h: 'How your license is calculated',
      pr_m_formula: 'Base + {share} of the value we measure together. At most a third of it.',
      pr_m_parts: [
        ['{base}', 'Base per year', 'For the first company with its ERP: running, connections and support. Each further company {extra}.'],
        ['{share}', 'Share of value', 'Of the annual value the value assessment and the pilot show on your data. Only the conservative case counts.'],
        ['⅓', 'Ceiling', 'The license is never more than a third of that value. You always keep at least three times what you pay.']
      ],
      pr_m_setup: 'Setup {setup} one-time, {setupx} for each further company.',
      pr_r_h: 'What makes the price fair',
      pr_rules: [
        ['We measure together.', 'Before the pilot we write down how things run today, and how we calculate. Both sides sign. We measure on your data, in your systems.'],
        ['Only the conservative case counts.', 'Whatever comes on top stays with you. Freed sales time never goes into the price.'],
        ['The price is fixed for a year.', 'No monthly billing by effect, no arguments over attribution, a budget you can plan. Year one counts half the value, because the ramp-up takes time.'],
        ['We measure again at every renewal.', 'If the value rises, the share rises with it. If it falls, your license falls too, never below the base.'],
        ['You keep at least three times what you pay.', 'If the license would be more than a third of the value, we cut it. If a third does not cover the base, we tell you in the fit check that it is not a fit yet.']
      ],
      pr_x_h: 'Examples with conservative assumptions',
      pr_x_cols: ['Revenue in scope', 'Companies', 'Value per year', 'License per year', 'You keep'],
      pr_x_cap: 'capped at ⅓',
      pr_x_note: 'With the conservative assumptions of the business case, from year two. Run your own numbers in the business case above.',
      pr_all: 'Every license includes: matching both ways, offers with margin, freight and your pricing rules, read-only connection to ERP, CRM and inbox, and nothing goes out without your team\'s approval.',
      pr_doc: 'Your path to DemandMatch', pr_doc_credit: ['', 'credited in full to the pilot', 'credited 100% to year one', 'base per year plus {share} of the measured value'],
      pr_tax_eur: 'All prices net, excl. VAT.', pr_tax_usd: 'Prices in US dollars for customers in the US, excl. sales tax.',
      pr_terms: 'Paid annually in advance, 12-month minimum term. The value assessment and the pilot are credited in full.',
      pr_cta: 'Book a fit check', pr_roi: 'Run your business case',
      pr_est_rev: 'Your annual revenue', pr_est_lic: 'Your license per year, estimated', pr_est_s: 'at {v} of value a year, counted conservatively. You keep {k}.',
      team: 'Founded in Berlin by', role_r: 'GTM, Enterprise Partnerships', role_b: 'CEO, Staff Forward Deployed Engineer',
      bio_b: '20+ years across business and code. Led eight business units and a 500 million dollar P&L in consumer products (Nike, Macy\'s, Quirky), then built and led engineering teams at BCG Digital Ventures and Policygenius in New York. NYU Stern.',
      bio_r: 'Builds AI-supported sales workflows that run on live sales systems, with a person approving every commercial decision. Background in digital strategy (OMMAX), financial advisory (EY) and data science (Le Wagon). Bachelor thesis on putting AI to work in German SMEs. ESCP.',
      end_h: 'Your next order<br><span class="mute">is already in your inbox.</span>', end_try: 'Back to the product',
      foot_tag: 'Stock and demand, matched automatically. For B2B distribution.', f_product: 'Product', f_company: 'Company', f_legal: 'Legal',
      imprint: 'Imprint', privacy: 'Privacy', foot_note: 'All data in the demo is sample data.',
      s_title: "DemandMatch for sales teams: beat your quota sooner",
      s_meta_desc: "For heads of sales and account executives in B2B distribution: DemandMatch reads every request, finds the material, warehouse and price and prepares the offer. You approve and sell.",
      s_nav: "For sales teams",
      s_link: "sales/",
      s_try_sales: "For sales teams: your day with DemandMatch",
      s_nav_day: "Your day",
      s_nav_roles: "Your role",
      s_nav_faq: "Questions",
      s_mail_subject: "DemandMatch: fit check for sales",
      s_h1: "A sales team that sells instead of searching.",
      s_h1b: "More sales, better margin.",
      s_lead: "DemandMatch brings requests and stock together. The offer is prepared, you only approve it.",
      s_tag: "SOFTWARE FOR SALES TEAMS IN B2B DISTRIBUTION",
      s_cta_video: "Watch the video, 1 minute",
      s_nav_video: "Video",
      s_nav_product: "Product",
      s_nav_before: "What it is",
      s_nav_value: "What it brings",
      s_chapters: [["#product", "Guided demo"], ["#video", "Explained in one minute"], ["#day", "Sales, day to day"], ["#requests", "Every kind of request"], ["#trust", "Approval and price rules"], ["#value", "Value by role"]], s_ch0: "What DemandMatch is",
      s_sy_h: "One workspace for your sales team.<br><span class=\"mute\">Instead of ten open apps.</span>",
      s_sy_sub: "Outlook, WhatsApp, Teams, Excel, data sheets, SAP and the CRM: DemandMatch reads from all of them and brings everything into one list. Nothing is replaced.",
      s_sy_off: "Today: every request means six apps.",
      s_sy_on: "With DemandMatch: one list, every request already checked.",
      s_to_product: "The product in detail",
      p_title: "DemandMatch: the product to try",
      p_meta_desc: "The real DemandMatch interface with sample data: Today, Inbox, Offer, Pipeline and Ask. Right in the browser, no sign-up.",
      p_nav: "The product",
      p_back: "Back to the sales page",
      p_h1: "Try our product.",
      s_try_note: "Sample data. Right in the browser, no sign-up.",
      p_end_h: "With your own data <span class=\"mute\">it looks even better.</span>",
      p_end_p: "In the fit check we connect a slice of your requests and your stock. You see your own list for today.",
      s_value_h: "What it brings.<br><span class=\"mute\">For the head of sales and everyone on the team.</span>",
      s_calc_sum: "Run it with your own numbers",
      s_calc_hint: "Revenue, margin, stock: every assumption is visible and adjustable.",
      s_for: "For heads of sales and sales reps in B2B wholesale.",
      s_board_h: "To do today",
      s_open: "{n} open",
      s_board_label: "Example: the list for today",
      s_cols: ["Customer", "Type", "Deadline", "Value", "Status"],
      s_rows: [["Novaform GmbH", "3 t PP 7032E3", "Offer", "Today, 12:00", "€4,140", "prep"], ["Medplast", "Scale for 1, 3 and 5 t PE-HD", "Scale", "Today, 15:00", "€7,100", "prep"], ["Hanse Closures", "24 t HDPE food grade", "Offer", "Tomorrow", "€33,600", "prep"], ["Harzer Kunststoff", "20 t PP block", "Offer", "Tomorrow", "€26,200", "follow"], ["Weser Getränketechnik", "Call-off 12 t HDPE", "Call-off", "Thursday", "€16,800", "prep"]],
      s_prep: "Answer prepared",
      s_follow: "Follow up: hold runs out",
      s_ok: "Approve",
      s_ok_done: "Draft in Outlook",
      s_board_foot: "Sorted by deadline, then value. Once approved, the draft sits in Outlook and you send it yourself. Sample data.",
      s_why1: "Monday, 8 am: forty requests in the inbox.",
      s_why2: "Each one means SAP, Excel, the price list, the freight table.",
      s_why3: "Follow-ups slip. Stock ages in the warehouse.",
      s_why4: "And Friday is month end.",
      s_day_h: "A day in wholesale is full.<br><span class=\"mute\">And only a little of it is prices.</span>",
      s_day: [["07:30", "Your list is ready.", "Every request is read, stock checked, the reply prepared. Sorted by deadline and value."], ["08:15", "Read. Approve. Next.", "Email, offer and checks on one screen. Once you approve, the draft sits in Outlook."], ["10:00", "Stock finds its customers.", "Lots that have sat too long, with the customers who buy exactly that. Tick them, approve."], ["13:30", "Nothing slips.", "Follow-ups move to the top with a draft ready. Anything unclear comes with the reason."], ["15:00", "Out to see customers.", "The afternoon belongs to the conversations that win orders."]],
      s_busy: [["07:30", [["currency-eur", "PRICE", "Price request PA6 GF30, 5 t", "Price scale worked out"], ["certificate", "COA", "Certificate of analysis for delivery 4471", "Certificate attached"], ["shield-check", "SDS", "Safety data sheet requested", "Current version attached"], ["receipt", "ORDER", "Purchase order as a PDF", "Order pre-entered in SAP"]]],
        ["09:00", [["truck", "DATE", "When does the material arrive?", "Date from SAP and the carrier"], ["arrows-clockwise", "CALL-OFF", "Framework call-off 20 t PP", "Call-off created"], ["phone", "CRM", "Notes after the call", "Written to the CRM"], ["swap", "ALTERNATIVE", "Grade not available", "Equivalent grade found"]]],
        ["11:00", [["flask", "SAMPLE", "25 kg sample for a trial", "Sample and delivery note ready"], ["trend-up", "PRODUCER", "Price increase +€80/t", "Open offers repriced"], ["package", "STOCK", "HDPE in stock for 9 weeks", "3 fitting customers found"], ["handshake", "NEGOTIATION", "Framework contract 2027"]]],
        ["13:30", [["hourglass-medium", "HOLD", "Hold runs out tomorrow", "Follow-up drafted"], ["globe", "CUSTOMS", "Certificate of origin for export", "Document attached"], ["credit-card", "CREDIT", "Credit limit almost reached", "Accounts informed"], ["warning", "COMPLAINT", "Damp material, unhappy customer"]]],
        ["15:00", [["map-pin", "VISIT", "Customer visit, Lake Constance"], ["envelope-simple", "FOLLOW-UP", "Offer from Monday", "Draft waiting in Outlook"], ["notebook", "REPORT", "Weekly report in the CRM", "Filled in automatically"], ["user-plus", "NEW ACCOUNT", "Win a new customer"]]]],
      s_ch_fold: "Fold or unfold this section",
      s_busy_dm: "Prepared by DemandMatch", s_busy_you: "Stays with you",
      s_busy_sum: "{a} tasks in one day. DemandMatch prepares {b}. {c} stay with you.",
      s_busy_go: "Let DemandMatch work", s_busy_again: "Again",
      s_d1_ui: [["31", "Answer prepared"], ["6", "Follow up"], ["4", "Needs a look"]],
      s_d2_ui_h: "Checks before sending",
      s_d2_ui: ["Price from your scale", "Freight to Lüdenscheid", "Margin within the band", "Salutation: formal"],
      s_d2_ok: "Every number and rule checked.",
      s_d3_lot: "HDPE food grade",
      s_d3_kind: "Aged",
      s_d3_free: "40 t free",
      s_d3_ui: [["Hanse Closures", "Next order expected in 6 days", "Usual quantity 24 t"], ["Weser Getränketechnik", "Buys an equivalent grade", "Usual quantity 12 t"]],
      s_d3_btn: "Prepare offers (2)",
      s_d4_ui: [["Follow up: hold runs out", "Harzer Kunststoff · 20 t PP block"], ["Needs a look", "Quantity missing or contradictory"]],
      s_d5_ui: [["15:00", "Visit at Novaform"], ["16:30", "First meeting, new account"]],
      s_split_h: "DemandMatch does the routine.<br><span class=\"mute\">The customer stays yours.</span>",
      s_auto_h: "Done by DemandMatch",
      s_auto: ["Reading requests from email, attachments and the CRM", "Recognising the customer, delivery address and grade", "Checking stock and inbound, holding the material", "Price from band, scale or framework contract, with freight", "Writing the reply, in German or English, with the right salutation", "Checking every number against the offer", "Reminding you to follow up"],
      s_you_h: "Stays with you",
      s_you: ["The relationship with the customer", "The approval: nothing goes out without you", "Clicking send, in your own Outlook", "Negotiation, complaints, the phone call", "Winning new accounts"],
      s_trust_h: "No wrong price.<br><span class=\"mute\">Not to your best customer.</span>",
      s_trust: [["AI writes words, not numbers.", "Prices, quantities, warehouses and weeks come from code and your rules. The AI only writes the text around them."], ["Approve is locked while anything is off.", "If the draft holds a number that is not in the offer, or a promise the offer does not make, it cannot be approved. The reason is shown next to it."], ["Margin below the band? Your team lead decides.", "Below the band, approval goes to the team lead; below the floor, to the product manager. You see at once who needs to approve."]],
      s_try_check: "Try it: change a number in the draft.",
      s_of_msg: "Message",
      s_of_from: "Sandra Brandt, Novaform GmbH",
      s_of_mail: "Good morning Mr Weber, we need 3 t of PP 7032E3 delivered to Lüdenscheid by week 4. Can you do it? Best regards, Sandra Brandt",
      s_of_reply: "Our reply",
      s_of_r_a: "Dear Ms Brandt, we are glad to deliver 3 t of PP 7032E3 from our Hamburg warehouse to Lüdenscheid in week 4, at ",
      s_of_r_b: " delivered. The offer is attached. Kind regards, Thomas Weber",
      s_of_p: "€1.38/kg",
      s_of_pw: "€1.28/kg",
      s_of_dec: "Decision",
      s_of_rows: [["Total value", "€4,140"], ["Margin", "11.4%"], ["Warehouse", "Hamburg, from stock"], ["Approval", "Sales"]],
      s_of_chk: "Checks before sending",
      s_of_ok: "Every number and rule checked.",
      s_of_bad: "Price per kg not in the offer",
      s_of_blocked: "Approval blocked: the checks found something.",
      s_of_break: "Change a number in the draft",
      s_of_fix: "Undo",
      s_roles_h: "What’s in it for you.<br><span class=\"mute\">Role by role.</span>",
      s_roles: [["chart-line-up", "Head of sales", "Your team makes the number without you chasing every request.", ["No request is left waiting: each one sits on a list with its deadline and value.", "Your pricing rules hold for everyone: bands, scales, the floor, approval levels.", "Scarce material is shared by call-offs, margin and arrival, as a proposal the product manager approves.", "Every step is logged. One switch stops everything."]], ["lightning", "Sales rep", "More offers out. Fewer evenings in Excel.", ["Every morning a finished list: prepared answers and follow-ups, by deadline and value.", "Price-only requests come back with the scale ready.", "If something is missing, DemandMatch says what, “No delivery date given”, instead of guessing.", "You stay in Outlook: the draft lands there, you send it."]]],
      s_roles_ui: [[["Margin within the band", "Sales"], ["Below the band", "Team lead"], ["Below the floor", "Product manager"]], [["Medplast only asks for a price", "Scale"], ["1 t", "€1.49/kg"], ["3 t", "€1.44/kg"], ["5 t", "€1.42/kg"]]],
      s_nav_req: "Requests",
      s_req_tag: "ONE INBOX, 20 KINDS OF REQUESTS",
      s_req_h: "Not only quotes.<br><span class=\"mute\">Everything that lands in a sales inbox.</span>",
      s_req_lead: "Most mail to sales is not a quote request. It is a certificate, a data sheet, a delivery date, a price for one more truck. DemandMatch recognises what the customer needs, finds the answer in your ERP, CRM and documents, and prepares the reply.",
      s_req_att: [["Offer_AN-2026-4738.pdf", "Freight table 2026 · DAP Warsaw", "Order A-88412 · 3 lines", "Frame contract RV-07 · 38 t left", "Sample_order_M-1182.pdf"], ["CoA_batch_4471.pdf", "TDS_PA6-GF30_EN.pdf", "SDS_PP-H-7032_EN.pdf", "Compliance_REACH_RoHS.pdf", "Certificate_of_origin_EUR1.pdf"], ["ERP · 18 t in stock, more in week 3", "Shipment DSV 4471 · arrives Thu", "OC_A-88412.pdf", "OC_A-88412_new.pdf", "Master data · octabin 1,000 kg"], ["Draft · follow-up AN-4690", "CoA_batch_4471.pdf", "PP-H 7035 · 42 t in stock", "Invoice_R-2026-1193.pdf", "CRM · change to approve"]], s_req_att_k: "Attachment or source",
      s_req: [["Prices and offers", [["Price request", "The offer with your price rules, freight and margin, ready to send."], ["Freight and Incoterms", "A price DAP Warsaw or FCA Hamburg, from your freight table."], ["Repeat order", "“Same as last time”: the items and quantities of the last order at today’s price."], ["Call-off from a contract", "Checks the quantity left on the contract and confirms at the contract price."], ["Sample request", "A sample order with lot, quantity and delivery address, ready to release."]]], ["Documents", [["Certificate of analysis (CoA)", "Finds the certificate for the exact lot that was delivered and attaches it."], ["Technical data sheet", "The current version for the grade the customer means."], ["Safety data sheet", "The current SDS in the customer’s language."], ["Compliance declarations", "REACH, RoHS, food contact, halal or kosher: the right declaration for the product."], ["Origin and customs", "Supplier’s declaration, certificate of origin and customs tariff number."]]], ["Delivery", [["Availability and lead time", "Stock, inbound and lead time from the ERP, as one date the customer can plan with."], ["Where is my order?", "Order status, carrier and arrival date from the order and the shipping documents."], ["Order confirmation", "The confirmation with prices, quantities and dates, checked against the order."], ["Change of date or quantity", "Checks whether the new date works and prepares the changed confirmation."], ["Packaging and loading", "Bags, octabins or bulk, pallet pattern, loading weight: from the master data."]]], ["After the sale", [["Follow-up", "An offer with no answer for nine days gets a short follow-up draft."], ["Complaint", "Logs it with order and lot, attaches the CoA and drafts a first reply. Quality takes it from there."], ["Substitute grade", "Out of stock or discontinued: suggests an equivalent grade that is available."], ["Invoice copy", "Finds the invoice or delivery note in the ERP and attaches it."], ["New contact or address", "Prepares the change in the CRM. You approve it."]]]],
      s_req_note: "Every answer is a draft. You read it, change it if you like, and send it yourself.",
      s_req_more: "Something else in your inbox? Tell us in the fit check.",
      s_req_hint: "Pick a request and see what DemandMatch prepares.",
      s_faq_h: "Questions from sales.",
      s_faq: [["Does DemandMatch send emails by itself?", "No. It prepares offers and replies. Once you approve, the draft sits in your Outlook and you send it yourself."], ["Does DemandMatch replace my job?", "No. It takes the searching, calculating and typing off your hands. The customers, the negotiation and the decision stay with you."], ["What if it misreads a request?", "When DemandMatch is unsure, it does not guess. The request goes to “Needs a look” with the reason in words. And every number in the draft is checked against the offer before you can approve it."], ["Do I have to learn a new system?", "Hardly. You work from one list for today and send from your own Outlook. SAP and the CRM stay as they are. DemandMatch only reads from them."], ["Do our pricing rules apply?", "Yes. Prices come from your rules: price band, scale, framework contract, plus freight to the delivery address. If the margin falls below, the team lead or the product manager decides."], ["How do we start?", "With a free fit check. Then a value assessment and a 30-day pilot on your real data, for one product family and one team. In weeks 3 and 4 your team works with it."]],
      s_end_h: "Show it to your team.<br><span class=\"mute\">Book a fit check, or try it now.</span>",
      s_end_cfo: "For finance: the business case",
      s_film_label: "Film: a morning in sales, first by hand, then with DemandMatch", s_film_pause: "Pause the film", s_film_play: "Play the film",
      menu_open: "Open menu", menu_close: "Close menu", menu_label: "Menu",
      rail_label: "Sections", roi_more: "Adjust all 13 assumptions", roi_less: "Show fewer assumptions", s_show_all: "Show all {n}", rail_go: "Go to card {n}"
    }
  };

  // ---------------------------------------------------------------- language (+ the shim the app reads)
  // each language is its own written-out page (/ and /en/, built by tools/build.mjs), so crawlers and agents
  // read the text without running scripts. The page's lang decides; old ?lang= links go to the right page.
  let lang = T[root.lang] ? root.lang : 'de';
  const asked = new URLSearchParams(location.search).get('lang');
  if (T[asked]) { try { sessionStorage.setItem('dm-lang', asked); } catch {} } // a language link counts for this visit (the script in <head>)
  if (T[asked] && asked !== lang && root.dataset[asked]) { location.replace(root.dataset[asked] + location.hash); }
  const listeners = [];
  window.UI = { get lang() { return lang; }, onLang(fn) { listeners.push(fn); }, t: k => T[lang][k] };

  // the headline is split into words so each one can rise on its own
  const split = el => { el.innerHTML = T[lang][el.dataset.split].split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(' '); };

  function apply() {
    const t = T[lang];
    root.lang = lang; document.title = t[root.dataset.title || 'title'];
    qa('[data-t]').forEach(el => { el.textContent = t[el.dataset.t] ?? ''; });
    qa('[data-th]').forEach(el => { el.innerHTML = t[el.dataset.th] ?? ''; });
    qa('[data-ta]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.ta] ?? ''); el.title = t[el.dataset.ta] ?? ''; });
    qa('[data-split]').forEach(split);
    qa('[data-mail]').forEach(a => { a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t[root.dataset.subject || 'mail_subject'])}`; });
    qa('[data-email]').forEach(el => { el.textContent = EMAIL; });
    qa('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    qa('[data-approve].done span').forEach(s => { s.textContent = t.c4_sent; });
  }
  apply();
  qa('.lang button').forEach(b => b.addEventListener('click', () => {
    // the choice is remembered, so the next visit opens in this language whatever the browser says (the script in <head>)
    try { localStorage.setItem('dm-lang', b.dataset.lang); sessionStorage.setItem('dm-lang', b.dataset.lang); } catch {}
    if (b.dataset.lang === lang) return;
    const to = root.dataset[b.dataset.lang];
    if (to) { location.href = to + location.hash; return; }
    lang = b.dataset.lang; apply(); listeners.forEach(fn => fn(lang));
  }));

  // ---------------------------------------------------------------- the logo (assets/logo/mark.svg, by Codex): two arcs, demand above and
  // supply below, that close into one circle. Inline with each arc as its own path, so on load they can slide together once.
  const MARK = `<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
    <path class="arc-d" d="M8.0835 30A24 24 0 0 1 55.9165 30H47.8745A16 16 0 0 0 16.1255 30Z"/>
    <path class="arc-s" d="M55.9165 34A24 24 0 0 1 8.0835 34H16.1255A16 16 0 0 0 47.8745 34Z"/></svg>`;
  qa('[data-logo="mark"]').forEach(el => { el.innerHTML = MARK; });
  // the same mark, plain, for the film and the app: wherever DemandMatch is named, its logo stands next to it (not the AI stars; Richard 2026-12-01)
  window.DM_MARK = MARK.replace(/ class="arc-[ds]"/g, '');

  // ---------------------------------------------------------------- header: hairline once the page moves
  const top = document.getElementById('top');
  const sentinel = Object.assign(document.createElement('div'), { className: 'sentinel' });
  document.body.prepend(sentinel); // 1px at the very top of the page
  new IntersectionObserver(([e]) => top.classList.toggle('scrolled', !e.isIntersecting)).observe(sentinel);

  // ---------------------------------------------------------------- phones: the menu and the action bar (mobile.css)
  // The menu opens a sheet under the header. While it is open the page behind it is locked and inert, so the focus
  // stays in the header and the sheet; Escape, a link, an action or a wider window close it.
  const menu = document.querySelector('[data-menu]'), menuB = document.querySelector('[data-menu-b]');
  const bar = document.querySelector('[data-mcta]');
  let syncBar = () => {};
  if (menu && menuB) {
    const behind = () => [document.getElementById('main'), document.querySelector('.foot'), document.querySelector('.skip')].filter(Boolean);
    let hideT;
    const setMenu = open => {
      if (open === (menuB.getAttribute('aria-expanded') === 'true')) return;
      clearTimeout(hideT);
      menuB.setAttribute('aria-expanded', String(open));
      menuB.setAttribute('aria-label', T[lang][open ? 'menu_close' : 'menu_open']); menuB.title = menuB.getAttribute('aria-label');
      top.classList.toggle('menu-on', open); root.classList.toggle('menu-open', open);
      behind().forEach(el => { el.inert = open; });
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open')));
      } else {
        menu.classList.remove('open');
        hideT = setTimeout(() => { menu.hidden = true; }, 260);
      }
      syncBar();
    };
    menuB.addEventListener('click', () => setMenu(menuB.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a, [data-open-app]')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuB.getAttribute('aria-expanded') === 'true') { setMenu(false); menuB.focus(); } });
    matchMedia('(min-width: 1100px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  }
  // Swipe rails (mobile.css, phones): a row of cards that snaps one card at a time, with small dots underneath that show
  // where you are and take you to a card. Arrow keys scroll the row once it has focus.
  qa('[data-rail]').forEach(rail => {
    const cards = [...rail.children]; if (cards.length < 2) return;
    const dots = Object.assign(document.createElement('div'), { className: 'rail-dots' });
    dots.innerHTML = cards.map((_, i) => `<button type="button" tabindex="-1" aria-label="${T[lang].rail_go.replace('{n}', i + 1)}"><i></i></button>`).join('');
    dots.setAttribute('aria-hidden', 'true');
    rail.after(dots);
    const phoneMQ = matchMedia('(max-width: 720px)'), focusable = () => (phoneMQ.matches ? rail.setAttribute('tabindex', '0') : rail.removeAttribute('tabindex'));
    focusable(); phoneMQ.addEventListener('change', focusable);
    const btns = [...dots.children];
    const at = () => { const x = rail.scrollLeft, w = cards[1].offsetLeft - cards[0].offsetLeft || 1; return Math.max(0, Math.min(cards.length - 1, Math.round(x / w))); };
    const mark = () => { const i = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4 ? cards.length - 1 : at(); btns.forEach((b, k) => b.classList.toggle('on', k === i)); };
    btns.forEach((b, i) => b.addEventListener('click', () => rail.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' })));
    rail.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    mark();
  });

  // ---------------------------------------------------------------- desktop: the header shows where you are (rail.css)
  // A header link is current while its section crosses the middle of the screen; between them none is.
  {
    const links = qa('.nav a[href^="#"]').map(a => [a, document.getElementById(a.getAttribute('href').slice(1))]).filter(([, s]) => s);
    if (links.length) {
      let raf = 0;
      const update = () => {
        raf = 0;
        const mid = innerHeight / 2;
        links.forEach(([a, s]) => { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      };
      addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
      addEventListener('resize', update);
      update();
    }
  }

  // ---------------------------------------------------------------- desktop: the section rail (rail.css)
  const HEAD = 'h1.h1, h2.h2, h2.say'; // section headlines, not the headings inside product cards
  // One dot per section that has a headline; the headline's first line is the dot's label. The dot of the section that
  // crosses the middle of the screen is the current one; the line fills down to it, and a bit further as you read on.
  {
    const secs = qa('main section').filter(s => s.parentElement.matches('main, .hero-gallery') && s.querySelector(HEAD));
    if (secs.length > 2) {
      const label = s => (s.querySelector(HEAD).innerText || '').split('\n')[0].trim();
      const rail = Object.assign(document.createElement('nav'), { className: 'rail' });
      rail.setAttribute('aria-label', T[lang].rail_label);
      rail.innerHTML = secs.map((s, i) => `<a href="#${s.id || 'top'}"><span>${label(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</span></a>`).join('');
      document.body.append(rail);
      const dots = [...rail.children];
      let raf = 0;
      const update = () => {
        raf = 0;
        const mid = innerHeight / 2, tops = secs.map(s => s.getBoundingClientRect().top);
        let i = 0; tops.forEach((t, k) => { if (t <= mid) i = k; });
        // how far into section i we are, to fill the line part of the way to the next dot
        const next = tops[i + 1] ?? (document.documentElement.scrollHeight - scrollY), span = next - tops[i];
        const p = i < secs.length - 1 ? Math.max(0, Math.min(1, (mid - tops[i]) / (span || 1))) : 0;
        dots.forEach((d, k) => { d.classList.toggle('now', k === i); d.classList.toggle('past', k < i); if (k === i) d.setAttribute('aria-current', 'location'); else d.removeAttribute('aria-current'); });
        const a = dots[i].offsetTop + 6, b = dots[Math.min(i + 1, dots.length - 1)].offsetTop + 6;
        rail.style.setProperty('--fill', `${a - dots[0].offsetTop + (b - a) * p}px`);
        // it appears once the hero headline has moved up
        rail.classList.toggle('on', scrollY > innerHeight * .35);
      };
      addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
      addEventListener('resize', update);
      update();
    }
  }

  // The bar shows once the hero's buttons are above the screen, and steps aside where the page's own closing buttons
  // or the footer are in view, and while the menu is open.
  if (bar) {
    const heroCta = document.querySelector('.hero .cta-row');
    let past = false; const ends = new Set();
    syncBar = () => {
      const on = past && !ends.size && !root.classList.contains('menu-open');
      bar.classList.toggle('on', on); bar.inert = !on;
    };
    if (heroCta) new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; syncBar(); }).observe(heroCta);
    const endIO = new IntersectionObserver(es => { es.forEach(e => (e.isIntersecting ? ends.add(e.target) : ends.delete(e.target))); syncBar(); });
    qa('.close .cta-row, .foot').forEach(el => endIO.observe(el));
  }

  // ---------------------------------------------------------------- entrance (hero) and reveals (everything else)
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));

  const revealIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); revealIO.unobserve(e.target);
  }), { rootMargin: '0px 0px -12% 0px' });
  qa('.rv').forEach(el => revealIO.observe(el));
  // the film's stage opens when it scrolls into view
  const filmSec = document.getElementById('film-sec');
  if (filmSec) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { filmSec.classList.add('seen'); io.disconnect(); } }, { threshold: .2 }).observe(filmSec);

  // cards and steps play their small product moment once, when they are well inside the screen
  const playIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('play'); playIO.unobserve(e.target);
  }), { threshold: .45 });
  qa('[data-play]').forEach(el => playIO.observe(el));

  // "Why": each line inks in as it crosses the middle of the screen (CSS scroll timeline where supported, else this)
  if (!CSS.supports('animation-timeline: view()') || reduced) {
    const lineIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-38% 0px -38% 0px' });
    qa('.say .ln').forEach(el => lineIO.observe(el));
    root.classList.add('no-sdt');
  }

  // ---------------------------------------------------------------- card 4: approve turns into "sent"; view opens the offer in the product
  document.addEventListener('click', e => {
    const ok = e.target.closest('[data-approve]');
    if (ok && !ok.classList.contains('done')) {
      ok.classList.add('done'); ok.closest('.ask').classList.add('sent');
      ok.querySelector('span').textContent = T[lang].c4_sent;
      return;
    }
    if (e.target.closest('[data-open-offer]')) document.dispatchEvent(new CustomEvent('dm:open', { detail: 'offer' }));
  });
})();
