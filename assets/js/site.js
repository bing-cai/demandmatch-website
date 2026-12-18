/* DemandMatch, atelier edition. All page text (DE default, EN), the UI shim the product app reads (window.UI),
   entrance + scroll reveals, and the small product moments in the four cards. No libraries. */
(() => {
  const EMAIL = 'hello@demandmatch.io';
  const root = document.documentElement;
  const qa = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const T = {
    de: {
      // the whiteboard page (2026-12-13): my German, not yet checked with DeepL or a native reader
      wb_hmk4b: "Ein Fenster, um Anteile zu gewinnen",
      wb_hmk4a: "Wettbewerber ohne Ware",
      wb_hmk3b: "Lieferzeiten und Einstandskosten",
      wb_hmk3a: "Kanal gesperrt, Hafenstreik, Frachtraten",
      wb_hmk2b: "Knappe Ware geht zuerst an die besten Kunden",
      wb_hmk2a: "Werksausfall, höhere Gewalt",
      wb_hmk1b: "Fallend: jetzt verkaufen. Steigend: halten, kein Rabatt",
      wb_hmk1a: "Preistrend je Produktfamilie",
      wb_hsu4b: "Was Sie verkaufen können, bevor es ankommt",
      wb_hsu4a: "Lieferungen",
      wb_hsu3b: "Was zuerst raus muss",
      wb_hsu3a: "Altbestand",
      wb_hsu2b: "Die echte Marge, wenn Preise sich bewegen",
      wb_hsu2a: "Wiederbeschaffungs- vs. Buchwert",
      wb_hsu1b: "Was Sie zusagen können, und bis wann",
      wb_hsu1a: "Freier Bestand je Lager",
      wb_hdm4b: "Wann man sich meldet",
      wb_hdm4a: "Quartalsende, Vertragsverlängerungen",
      wb_hdm3b: "Ein Grund anzurufen",
      wb_hdm3a: "Ihre Nachrichten: neues Werk, Übernahme",
      wb_hdm2b: "Konditionen, und ob man überhaupt anbietet",
      wb_hdm2a: "Ihr Zahlungsverhalten",
      wb_hdm1b: "Erwartete Menge und Risiko",
      wb_hdm1a: "Ihr Endmarkt",
      wb_hco4b: "Den Lieferanten stärken, bei dem Menge fehlt",
      wb_hco4a: "Bonusschwellen bei Lieferanten",
      wb_hco3b: "Mehr Gewicht für diese Matches",
      wb_hco3a: "Produktlinien und Regionen im Fokus",
      wb_hco2b: "Altbestand wird stärker angeboten",
      wb_hco2a: "Cash-Ziel",
      wb_hco1b: "Die Reihenfolge und die Freigabestufen",
      wb_hco1a: "Rohertragsziel und Margenuntergrenze",
      wb_hover: "Zeigen Sie auf ein Feld, um zu sehen, was es an der Entscheidung ändert.",
      wb_hx: "Was es ändert",
      wb_diff_ey: "Die Engine",
      wb_diff_h: "Was anders ist als bei Ihren heutigen Systemen",
      wb_diff_p: "Vier Arten von Eingaben. Ein Gehirn. Ihre Systeme haben nur die ersten beiden.",
      wb_co_k: "Unternehmen",
      wb_co_s: "Strategie, Fokusprodukte, Margen- und Cash-Ziele",
      wb_dem_k: "Nachfrage",
      wb_crm: "CRM",
      wb_mail: "E-Mail",
      wb_phone: "Telefon",
      wb_text: "SMS",
      wb_sup_k: "Bestand",
      wb_erp: "Bestand im ERP",
      wb_wh: "Lager",
      wb_price: "Preislisten",
      wb_ship: "Lieferungen",
      wb_mk_k: "Markt",
      wb_mk_s: "Wettbewerber, Lieferantenpreise, Transportwege",
      wb_eng_k: "Matching Engine",
      wb_eng_tl: "Prioritätenliste für heute",
      wb_bf_load: "Brain lädt …",
      wb_bf_full: "Brain aufgeladen",
      wb_bf_go: "Jetzt Prioritätenliste ansehen",
      wb_eng_s: "Wer fragt · was ist frei · was bringt am meisten · passt es · wer gibt frei",
      wb_dec_h: "So entscheidet das Gehirn",
      wb_bm_gp: "Rohertrag",
      wb_bm_r: "5 Gründe",
      wb_bm_tl: "Priorität auf der Liste von heute",
      wb_bmk1: "Zeit",
      wb_bmk2: "Bestand",
      wb_bmk3: "Markt",
      wb_bmk4: "Ziele und Kunde",
      wb_bmk5: "Chance auf den Auftrag",
      wb_bm1: "Wartet jemand, oder läuft eine Reservierung aus?",
      wb_bm2: "Muss diese Charge raus?",
      wb_bm3: "Fallen oder steigen die Preise?",
      wb_bm4: "Ist es ein Fokusprodukt oder ein wichtiger Kunde?",
      wb_bm5: "Bestellt dieser Kunde in der Regel?",
      wb_gx_h: "Woher kommt der Rohertrag?",
      wb_gx_p: "Was das Geschäft einbringen kann, minus was die Ware Sie gekostet hat.",
      wb_gx_rev: "Möglicher Umsatz",
      wb_gx_revv: "21.000 €",
      wb_gx_cost: "Wareneinsatz",
      wb_gx_costv: "16.800 €",
      wb_gx_gpv: "4.200 €",
      wb_gx_from: "Der mögliche Umsatz kommt aus",
      wb_gx_a: "Einer Anfrage",
      wb_gx_as: "Die Menge, die der Kunde anfragt, zu Ihrem Preis. Weber fragt 20 t zu 1.050 € je t an.",
      wb_gx_b: "Einem Kunden, dessen Bestellung fällig ist",
      wb_gx_bs: "Noch hat niemand angefragt. Das Gehirn nimmt die übliche Bestellung aus Ihrer SAP-Historie.",
      wb_gx_n: "Der Wareneinsatz ist, was die Charge Sie gekostet hat, aus SAP. Beispielzahlen.",
      wb_tx_h: "Die Liste von heute ist das Produkt",
      wb_tx_p: "Der erste Bildschirm, den jeder Account Executive in DemandMatch öffnet. Erst nach Rohertrag sortiert, dann verschieben die Gründe jede Aufgabe.",
      wb_tx_go: "Produkt ansehen",
      wb_tx_today: "Heute",
      wb_tx_rank: "Ihre Kunden-To-do-Liste, sortiert nach Rohertrag",
      wb_tx_inbox: "Eingang",
      wb_tx_stock: "Bestand anbieten",
      wb_tx_r1a: "Anfrage",
      wb_tx_r1b: "Anfrage · wartet, Charge kurz vor Ablauf",
      wb_tx_r2a: "Nachfassen",
      wb_tx_r2b: "Nachfassen · wartet",
      wb_tx_r3: "Bestellung fällig",
      wb_tx_ns: "noch keine Punktzahl",
      wb_tx_s1: "Punktzahl 6.907",
      wb_tx_s2: "Punktzahl 5.750",
      wb_tx_s3: "Punktzahl 4.900",
      wb_tx_g1: "4.200 €",
      wb_tx_g2: "5.000 €",
      wb_tx_g3: "4.900 €",
      wb_q1: "Wer fragt an, und was kauft der Kunde sonst?",
      wb_q2: "Was haben wir frei, wo, und bis wann?",
      wb_q3: "Welches Angebot bringt den höchsten Rohertrag?",
      wb_q4: "Passt es zu unseren Zielen, und was macht der Markt?",
      wb_q5: "Wer muss es freigeben?",
      wb_rules_h: "Ihre Logik, nicht unsere. Jedes Unternehmen setzt eigene Regeln:",
      wb_r1: "Nie unter der Preisuntergrenze",
      wb_r2: "Schlüsselkunden zuerst",
      wb_r3: "Fokusprodukte nach vorne",
      wb_r4: "Langsamdreher zuerst abbauen",
      wb_r5: "Freigabe ab 25.000 €",
      wb_r6: "+ Ihre eigene Regel",
      wb_sc_h: "Jede Aufgabe bekommt eine Punktzahl",
      wb_sc_f: "Rohertrag × jeder Grund, der heute zutrifft",
      wb_sc1k: "Zeit",
      wb_sc1s: "Reservierter Bestand wird bald frei, ein Kunde wartet, eine Bestellung ist überfällig",
      wb_sc1w: "× 1,15 bis 1,69",
      wb_sc2k: "Bestand",
      wb_sc2s: "Chargen kurz vor Ablauf, alte Chargen, Überbestand, seit 12 Monaten Unverkauftes",
      wb_sc2w: "× 1,15 bis 1,30",
      wb_sc3k: "Markt",
      wb_sc3s: "Fallende Preise: früher verkaufen. Steigende: es kann warten. Erst Ihr Signal, dann Ihre Einstandspreise, dann öffentliche Preisindizes, jede Nacht gelesen",
      wb_sc3w: "× 0,90 bis 1,20",
      wb_sc4k: "Ziele und Kunde",
      wb_sc4s: "Fokusprodukte, strategische Kunden, Vertragskunden",
      wb_sc4w: "× 1,10 bis 1,25",
      wb_sc5k: "Chance auf den Auftrag",
      wb_sc5s: "Gelernt aus jedem gewonnenen und verlorenen Angebot: wie oft dieser Kunde bestellt, was er angeboten bekommt",
      wb_sc5w: "× 0,70 bis 1,30",
      wb_scn1a: "Eine Liste.",
      wb_scn1b: "Anfragen, Nachfassen und Kunden, deren Bestellung fällig ist, stehen in derselben Reihenfolge. Ein fälliger Kunde zählt mit dem Rohertrag seiner üblichen Bestellung.",
      wb_scn2a: "Sie lernt.",
      wb_scn2b: "Jede Nacht hält die Engine fest, aus welchen Angeboten Aufträge wurden, und rechnet daraus die Chance je Kunde.",
      wb_scn3a: "Nichts ist versteckt.",
      wb_scn3b: "Jede Aufgabe zeigt ihre Gründe und Gewichte. Gerechnet wird mit festen Regeln, keine KI schätzt eine Zahl. Alle Gründe zusammen bewegen eine Aufgabe höchstens um den Faktor 3. Die Gewichte sind Startwerte, Sie setzen Ihre eigenen.",
      wb_uc_ey: "Use Cases", wb_soon: "Bald verfügbar", wb_v1t: "Marge geschützt", wb_v1s: "Jedes Angebot nach Ihren Regeln kalkuliert", wb_v1_label: "Film ansehen: Marge geschützt", wb_v2t: "Bestand wird zu Geld", wb_v2s: "Alter und überzähliger Bestand findet die richtigen Käufer", wb_v2_label: "Film ansehen: Bestand wird zu Geld", wb_v3t: "Mehr Aufträge gewonnen", wb_v3s: "Schneller antworten, und eine Engine, die lernt, was gewinnt", wb_v3_label: "Film ansehen: Mehr Aufträge gewonnen", wb_v4t: "Wachstum mit Bestandskunden", wb_v4s: "Zurückgewinnen, Cross-Selling, Upselling. Bald verfügbar", wb_v4_label: "Film ansehen: Wachstum mit Bestandskunden", wb_v5t: "Strategie, die in der Liste ankommt", wb_v5s: "Ihre Ziele und der Markt prägen jeden Arbeitstag", wb_v5_label: "Film ansehen: Strategie, die in der Liste ankommt", wb_v6t: "Kontrolle", wb_v6s: "Ein Mensch gibt jedes Angebot frei", wb_v6_label: "Film ansehen: Kontrolle", wb_v7t: "Antworten in Minuten", wb_v7s: "Bestand, Preis, Fracht und Marge schon berechnet", wb_v7_label: "Film ansehen: Antworten in Minuten", wb_v8t: "Eine priorisierte Liste", wb_v8s: "Was zuerst kommt, und warum", wb_v8_label: "Film ansehen: Eine priorisierte Liste", wb_v9t: "Verkäufe auf dem Tisch", wb_v9s: "Fällige Kunden, Bestand zum Anbieten, abwandernde Kunden", wb_v9_label: "Film ansehen: Verkäufe auf dem Tisch", wb_v10t: "Verlässlich", wb_v10s: "Wenn es unsicher ist, fragt es nach", wb_v10_label: "Film ansehen: Verlässlich", wb_fm_t: "Keine Marge verschenkt", wb_fm_s: "Jedes Angebot nach Ihren Regeln kalkuliert", wb_fm_label: "Film ansehen: Keine Marge verschenkt", wb_uc_h: "Wo die Matching Engine Ihnen Marge bringt", wb_uc_p: "Kurze Hochformat-Filme. Wir arbeiten mit DemandMatch als Vertrieb und sagen laut, was wir denken.", wb_f1t: "Von der Anfrage zum Angebot", wb_f1s: "Aus einer E-Mail wird ein Angebotsentwurf", wb_f2t: "Verkaufen, was liegt", wb_f2s: "Bestand findet seine Käufer", wb_f3t: "Knapper Bestand", wb_f3s: "Wer die letzten Paletten bekommt", wb_f4t: "Kein Kunde vergessen", wb_f4s: "Die Nachbestellung, nach der noch keiner gefragt hat", wb_f5t: "Aufträge und Auskünfte", wb_f5s: "Datenblätter, Termine, Status", wb_film1: "Film 1", wb_film2: "Film 2", wb_film3: "Film 3", wb_film4: "Film 4", wb_film5: "Film 5", wb_silo_ey: "Mehr, als ein Kopf fasst",
      wb_silo_h: "Eine gute Entscheidung braucht mehr Wissen, als ein Mensch haben kann",
      wb_silo_p: "Jeder hat sein eigenes Postfach und seine eigene Tabelle. Unternehmensziele und Marktnachrichten kommen nie im Angebot an. DemandMatch bringt alles in ein Gehirn.",
      wb_silo_a: "Heute: jeder für sich",
      wb_silo_b: "Mit DemandMatch: ein Gehirn",
      wb_s1: "Strategiepapier, irgendwo",
      wb_s2: "Marktnachrichten, die keiner liest",
      wb_s3: "Unternehmensdaten im ERP",
      wb_c1: "Company data",
      wb_c2: "Strategie",
      wb_c3: "Market info",
      wb_c4: "Customer data",
      wb_c5: "Product info",
      wb_silo_foot: "Jeder im Vertrieb verkauft mit dem Wissen des ganzen Unternehmens.",
      wb_ops_ey: "Für Vorstand und Aufsichtsrat",
      wb_ops_h: "Die Zahlen des Vorstands über den Vertrieb umsetzen",
      wb_ops_p: "Der Vorstand setzt die Zahl. Die Engine übernimmt das Denken: Sie bricht die Zahl herunter, bringt jede Anfrage mit Bestand zusammen und schreibt die Liste für jeden im Vertrieb. Jedes freigegebene Angebot zählt zurück.",
      wb_b_k: "Der Vorstand setzt",
      wb_ops_ps: "Der Vorstand setzt die Zahl. Die Engine macht daraus die Liste für jeden im Vertrieb.",
      // 2026-12-18 (Richard, mockup mockups/board-pixel): the three pixel pictures in #board
      bp_1: 'Der Vorstand setzt die Zahlen.', bp_1s: '12 Mio. € Umsatz, 5 % Marge, 8.000 t Volumen · Beispiel',
      bp_2: 'Das Gehirn denkt es durch.', bp_2s: 'Jede Nacht bricht es die Zahlen herunter und bringt jede Anfrage mit Bestand zusammen.',
      bp_3: 'Annas Angebote sind fertig.', bp_3s: '07:00 Uhr: ihr Teil der Zahl, als Angebote zum Versenden. Jedes Ja zählt zurück.', bp_chip: '6 Angebote bereit',
      wb_ex: "Beispiel",
      wb_b1: "Rohertrag",
      wb_b1v: "12 Mio. € in diesem Jahr",
      wb_b2: "Marge",
      wb_b2v: "mindestens 18 %",
      wb_b3: "Cash",
      wb_b3v: "2 Mio. € Langsamdreher abbauen",
      wb_b4: "Fokus",
      wb_b4v: "drei Produktgruppen, zehn Schlüsselkunden",
      wb_e_s: "denkt es durch, jede Nacht",
      wb_e1: "Bricht die Zahl des Vorstands auf Team, Kunde und Produkt herunter",
      wb_e2: "Liest jede Anfrage, jede Palette, jedes offene Angebot",
      wb_e3: "Bringt Nachfrage und Bestand zusammen",
      wb_e4: "Ordnet jeden Match danach, was er zur Zahl beiträgt",
      wb_e5: "Gewichtet Ihre Ziele und was der Markt macht",
      wb_e6: "Schreibt für jeden im Vertrieb die Liste für den Morgen",
      wb_t_k: "Jeder im Vertrieb, 07:00 Uhr",
      wb_t_ready: "Angebote bereit",
      wb_t_note: "Balken: wie viel vom eigenen Teil der Zahl erreicht ist",
      wb_back: "Jedes freigegebene Angebot zählt auf die Zahl des Vorstands",
      wb_back_s: "bisher, von 12 Mio. €",
      td_ey: "Wo wir heute stehen",
      td_h: "Wir suchen einen Enterprise-Partner, mit dem wir das Produkt bauen",
      td_p: "Ein etabliertes Unternehmen, das das Produkt <b>mit uns gestalten</b> will, nicht nur kaufen. Wir sprechen mit einigen Unternehmen und wollen bis Anfang 2027 entscheiden.",
      td_w1: "Jetzt",
      td_k1: "Live bei einem Wachstumsunternehmen",
      td_s1: "11 Account Executives arbeiten täglich damit.",
      td_w2: "Jetzt",
      td_k2: "Im Gespräch",
      td_s2: "Mit einigen etablierten Unternehmen.",
      td_w3: "Anfang 2027",
      td_k3: "Wir wählen unseren Partner",
      td_s3: "Ein Unternehmen, mit dem wir das Produkt bauen.",
      td_q_aria: "Stimmen von Account Executives", td_q_h: "Was die Account Executives bei unserem Live-Kunden sagen",
      td_t1: "Priorisieren",
      td_q1: "Zu viele Aufgaben, kaum zu priorisieren. Jetzt ist alles gerankt und nach Art sortiert.",
      td_t2: "Weniger Overhead",
      td_q2: "Erledigtes verschwindet einfach. Der Kopf ist frei für den nächsten Kunden.",
      td_t3: "Kaufrhythmus",
      td_q3: "Das Tool sagt mir, wann ich anrufen soll. Wie, weiß ich selbst.",
      td_t4: "Datenblätter",
      td_q4: "Das richtige Datenblatt hängt schon dran. Dutzende Male am Tag.",
      td_who: "Account Executive",
      td_where: "Wachstumsunternehmen",
      wb_easy_ey: "Einrichtung",
      wb_easy_h: "Einfach eingerichtet",
      wb_easy_p: "Kein neues System, das Ihr Team lernen muss, und nichts zu installieren.",
      wb_st1_k: "Nur Lesezugriff",
      wb_st1: "E-Mail, CRM und ERP. Wir lesen nur.",
      wb_st2_k: "Ihre Regeln",
      wb_st2: "Ein Termin mit der Vertriebsleitung.",
      wb_st3_k: "Erste Liste",
      wb_st3: "Ihr Team öffnet seine erste Liste in ein paar Wochen.",
      wb_easy_btn: "So läuft die Einrichtung",
      wb_cu_ey: "Für Ihr Unternehmen gemacht",
      wb_cu_h: "Zwei Dinge passen wir an",
      wb_cu_p: "Die Engine denkt, wie Ihr Unternehmen denkt. Das Produkt sieht aus, wie Ihr Unternehmen aussieht.",
      wb_cu1_k: "1 · Das Gehirn",
      wb_cu1_s: "die Logik Ihres Unternehmens",
      wb_cu1_p: "Ihre Preisregeln, Ihre Prioritäten, Ihre Freigaben. Wir schreiben sie gemeinsam in die Engine, und Sie können sie jederzeit ändern.",
      wb_p1: "Preisuntergrenze je Produktgruppe",
      wb_p1v: "18 %",
      wb_p2: "Mengenrabatt ab",
      wb_p2v: "500 Stück",
      wb_p3: "Schlüsselkunden bekommen Ware zuerst",
      wb_p3v: "An",
      wb_p4: "Freigabe durch die Leitung ab",
      wb_p4v: "25.000 €",
      wb_cu2_k: "2 · Der Look",
      wb_cu2_s: "Ihre Marke, Ihr Stil",
      wb_cu2_p: "Ihre Farben, Ihr Logo, Ihr Stil. Ihr Team öffnet ein Werkzeug, das sich wie das eigene anfühlt. Probieren Sie es aus:",
      wb_th1: "DemandMatch",
      wb_th2: "Marine und Orange",
      wb_th3: "Waldgrün",
      wb_th4: "Graphit und Rot",
      wb_pv_today: "Heute",
      wb_pv1: "Preisanfrage · Kugellager",
      wb_pv2: "Nachbestellung fällig · Stahlrohr",
      wb_pv3: "Langsamdreher · Hydrauliköl",
      wb_pv_ok: "Freigeben",
      wb_pv_open: "Öffnen",
      title: 'DemandMatch · Exponentielles Wachstum bei Umsatz und Marge',
      skip: 'Zum Inhalt', nav_value: 'Nutzen', nav_faq: 'Fragen', nav_roi: "Ihr Potenzial", nav_product: 'Produkt', nav_why: 'Warum', nav_cases: 'Use Cases', uc_home_h: 'Use Cases. <span class="mute">Jeder Schritt im Innendienst, in einem Produkt.</span>', nav_how: 'So funktioniert es', nav_pilot: 'Pilot',
      nav_aria: 'Seiten', cta: 'Fit-Check anfragen', cta_roi: 'ROI berechnen', cta_try: 'Produkt ansehen', mail_subject: 'DemandMatch: Fit-Check',
      fc_h: 'Fit-Check anfragen', fc_lead: 'Kostenlos, 30 Minuten. Name, Unternehmen und E-Mail genügen, wir melden uns.',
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
      h1: 'Bestand automatisch mit der Nachfrage zusammenbringen.', h1_mark: 'zusammenbringen',
      lead: 'Jede Anfrage, jede Palette, jedes offene Angebot. Jeden Morgen sortiert nach dem Rohertrag, der auf dem Spiel steht.',
      em_alt: 'Links kommen laufend Anfragen Ihrer Kunden herein: Preise, Datenblätter, Liefertermine, Nachbestellungen. Rechts liegt, was Sie schon haben: Bestand im ERP, Datenblätter, Preislisten, Kundenhistorie im CRM. In der Mitte holt die Matching Engine von DemandMatch zu jeder Anfrage die Antwort aus den richtigen Quellen und legt den nächsten Schritt vor: Angebot senden, Datenblatt senden, Liefertermin bestätigen, nachfassen. Umgekehrt findet sie zu Überbestand und Ware im Zulauf die Kunden, die genau das kaufen, und zeigt dem Einkauf, was bald fehlt.',
      vn_dem_s: 'Ändert sich jede Woche', vn_sup_s: 'Tausende Artikel, jeder mit eigener Spezifikation', vn_btn: 'Match', vn_btn_a: 'Match: den Abgleich noch einmal abspielen', vn_click: 'Hier klicken', vn_cust: 'Kunde', vn_left: 'Geht leer aus', vn_sum_k: '3 Matches · 2 gehen leer aus', vn_sum: '3 Entwürfe warten auf Ihre Freigabe', vn_alt: 'Zwei Kreise, Nachfrage und Bestand. In der Schnittmenge treffen drei Kunden auf drei passende Kartons, zwei Kunden gehen leer aus. Drei Entwürfe warten auf Ihre Freigabe.',
      em_dem_k: 'Nachfrage', em_dem_s: 'Anfragen von Ihren Kunden', em_sup_k: 'Bestand', em_sup_s: 'Was Sie schon haben', em_core_k: 'Matching Engine', em_out_k: 'Heute erledigt',
      em_src: [['erp', 'ERP', 'Bestand und Lieferzeit'], ['pdf', 'Datenblätter', 'Technische Dokumente'], ['price', 'Preislisten', 'Preise und Konditionen'], ['crm', 'CRM', 'Kunden und Historie']],
      em_cases: [['Preisanfrage', 'Ventile DN50', ['erp', 'price'], 'Angebot an Kunden senden', '200 Stk. · lagernd · Marge 24 %'], ['Datenblatt', 'Kugellager 6205', ['pdf'], 'Datenblatt an Kunden senden', 'Datenblatt_6205.pdf'], ['Verfügbarkeit', 'Elektromotor 4 kW', ['erp'], 'Liefertermin bestätigen', '120 lagernd · Lieferung KW 3'], ['Nachbestellung', 'Hydrauliköl HLP 46', ['crm', 'erp'], 'Deal abgeschlossen', 'wie beim letzten Mal · 40 Fässer'], ['Preisanfrage', 'Edelstahlrohr 1.4301', ['erp', 'price'], 'Angebot an Kunden senden', '600 m · Zulauf KW 2 · Marge 19 %'], ['Datenblatt', 'Zahnradpumpe ZP-40', ['pdf'], 'Datenblatt an Kunden senden', 'Datenblatt_ZP-40.pdf'], ['Verfügbarkeit', 'Getriebe G-90', ['erp'], 'Liefertermin bestätigen', '8 lagernd · Lieferung morgen']],
      em_follow: ['Nachfassen', 'Angebot AN-4690', ['crm'], 'Beim Kunden nachfassen', 'seit 9 Tagen keine Antwort'],
      // the other way round (TEST test/two-way): the stock finds its customers; purchasing sees what will run out. [kind, product, sources, next step, detail, [[customer, why]]]
      em_mode_l: 'Richtung der Engine', em_mode_d: 'Anfrage findet Ware', em_mode_s: 'Ware findet Kunden', em_dem_s2: 'Kunden, die genau das kaufen',
      em_stock: [['Überbestand', 'Edelstahlrohr 1.4301', ['crm', 'price'], 'Angebote an 5 Kunden senden', '2.400 m über Ziel · Preis je Kunde', [['Kessler Anlagenbau', 'kauft die Sorte'], ['Brandt Fördertechnik', 'hat angefragt'], ['Lindner Pumpen', 'bestellt alle 6 Wochen'], ['Weber Prozesstechnik', 'kaufte im Frühjahr 1.800 m'], ['Roth Lebensmitteltechnik', 'Projekt im März']]], ['Zulauf', 'Elektromotor 4 kW', ['crm', 'erp'], 'Ware vor Eingang anbieten', '300 Stk. kommen KW 3 · noch nicht verkauft', [['Otto Antriebe', 'bestellt quartalsweise'], ['Hagen Maschinenbau', 'hat angefragt'], ['Kessler Anlagenbau', 'braucht Ersatzmotoren'], ['Lindner Pumpen', 'baut ihn in Pumpen ein']]], ['Einkauf', 'Hydrauliköl HLP 46', ['crm', 'erp'], 'Jetzt 60 Fässer nachbestellen', 'reicht noch 9 Tage · 4 Kunden bestellen monatlich', []], ['Unterbestand', 'Kugellager 6205', ['crm', 'price'], 'Rahmenverträge zuerst bedienen', '120 Stk. für 400 Stk. Bedarf', [['Otto Antriebe', 'Rahmenvertrag'], ['Kessler Anlagenbau', 'A-Kunde']]], ['Überbestand', 'Zahnradpumpe ZP-40', ['crm', 'price'], 'Angebote an 4 Kunden senden', '38 Stk. · liegt seit 9 Monaten', [['Lindner Pumpen', 'hat 2025 gekauft'], ['Hagen Maschinenbau', 'kauft die Baureihe'], ['Brandt Fördertechnik', 'braucht Ersatzteile'], ['Weber Prozesstechnik', 'hat die Vorgängerpumpe']]], ['Einkauf', 'Ventile DN50', ['crm', 'price'], 'Mengenrabatt nutzen', '3 Kunden brauchen 600 Stk. · 8 % ab 500 Stk.', []]],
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
      why_eyebrow: 'Das Problem', st_more: "Was passiert", bd_ex_s: "Ein Beispiel: Die Polymerpreise fallen", bd_note: "Hinweis", team_h: 'Mit wem Sie arbeiten.',
      gp_in: ["Postfach", "Anfragen warten", "beantwortet"], gp_wh: ["Lager", "Bestand wartet", "in Bewegung"], gp_lost: "Umsatz verloren", gp_req: [["Hanse Closures", "braucht 24 t PP", "seit 3 Tagen offen", "Angebot bereit"], ["Medplast", "braucht 6 t PA66 GF30", "seit 26 Stunden offen", "Angebot bereit"], ["Weser Getränketechnik", "braucht 18 t HDPE", "seit 5 Tagen offen", "Angebot bereit"]], gp_stock: [["18 t HDPE", "Hamburg, Halle 14", "210 Tage im Lager", "passt zu Weser"], ["24 t PP 7032E3", "Rotterdam", "48 Tage im Lager", "passt zu Hanse"], ["6 t PA66 GF30", "Hamburg, Halle 3", "95 Tage im Lager", "passt zu Medplast"]], gp_alt: "Beispiel: Drei Anfragen warten im Postfach, drei Posten warten im Lager. DemandMatch ordnet jeder Anfrage den passenden Bestand zu.",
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
      // 2026-12-18 (Richard, mockup mockups/germany-gate): who in the customer's house asks, and their short question; our answer is ge_items
      ge_q: [['Betriebsrat', 'Wer sieht, was ich tue?'], ['Datenschutzbeauftragte', 'Wo liegen die Daten?'], ['IT-Leitung', 'Schreibt das Tool in unser ERP?'],
        ['Vertriebsleitung', 'Welche Mails lest ihr?'], ['Geschäftsführung', 'Gleich alle Länder?'], ['Finanzen', 'Passt das in unser Budget?']],
      ge_chip: 'Unsere Antwort', ge_score: 'Geklärt: {n} von 6', ge_all: 'Alles im Plan.',
      st_h: "Nach jedem Schritt entscheiden Sie.", st_step: 'Schritt', st_ph: ['Bis zum Start', 'Im Betrieb'], st_cols: ['Schritt', 'Was passiert', 'Dauer', 'Preis'],
      st_rows: [["Fit-Check","Ein Gespräch über Ihre Eckdaten: Branche, Umsatz, ERP und Vertrieb. Danach ein Vorschlag mit Umfang.","1 bis 2 Wochen","Kostenlos","unverbindlich"],["Potenzialanalyse","Aus einem lesenden Datenauszug rechnen wir in Euro, was heute verloren geht. Ergebnis: Ausgangslage und Business Case.","3 Wochen","Kostenlos","unsere Investition: drei Wochen unserer Zeit"],["Pilot","Eine Produktfamilie, ein Team, ein Land. Erfolgskriterien vorher schriftlich, danach entscheiden Sie.","30 Tage","Festes Angebot","nach Umfang, vor dem Start vereinbart"],["Einführung","Volle Anbindung an ERP, CRM und Postfach im ersten Land, alle Produktfamilien, Schulung Ihres Teams.","2 bis 3 Monate","Teil Ihres Angebots","einmalig"],["Lizenz","Betrieb, Support und Updates. Bei jeder Verlängerung messen wir den Wert neu.","jährlich","Folgt dem Wert","auf gemessenen Zahlen, fest für ein Jahr"],["Erweiterung","Jedes weitere Land oder jede weitere Gesellschaft mit eigenem ERP.","je Land","Gleiche Methode","ein Land nach dem anderen"]],
      faq_eyebrow: 'Fragen und Antworten', faq_h: 'Was Sie über DemandMatch<br><span class="mute">wissen sollten.</span>', faq_all: 'Alle Fragen zeigen',
      faq: [["Was ist DemandMatch?", "DemandMatch ist Software für Großhändler, Handelshäuser und Distributoren. Sie gleicht automatisch ab, was Sie auf Lager und im Zulauf haben, mit dem, was Ihre Kunden brauchen. Zu jeder Anfrage aus E-Mail, Telefon oder CRM findet sie das passende Produkt, das Lager und den Preis und bereitet das Angebot vor. Umgekehrt findet sie die Kunden, die kaufen, was im Überbestand liegt, im Lager altert oder im Zulauf ist. Jeden Morgen bekommt jede Person im Vertrieb eine Liste, sortiert nach dem Rohertrag, um den es geht. Ihr Team prüft und gibt frei."], ["Für wen ist DemandMatch gemacht?", "Für Großhändler, Handelshäuser und Distributoren mit mehr als 1 Mrd. € Jahresumsatz, die ab Lager an viele Geschäftskunden verkaufen: Chemie und Kunststoffe, Metalle, Elektronikbauteile, Industrie- und Technikbedarf, Baustoffe, Lebensmittelrohstoffe und Vergleichbares. Am besten passt es, wo Tausende Artikel und mehrere Lager auf ein großes Vertriebsteam und viele Anfragen am Tag treffen. Gemacht ist es für Vertriebsleitung, Außendienst und Innendienst, und für die Finanzleitung, die es an Marge und Bestand sehen will."], ["Warum braucht ein Unternehmen dieser Größe das?", "Weil in dieser Größe niemand mehr alles sieht. Das ERP kennt den Bestand, das CRM die Kunden, im Postfach liegen die Anfragen, und Ihr Vertrieb verbindet die drei von Hand. Anfragen warten, Angebote gehen unter dem Preis raus, den Ihre Regeln erlauben, Kunden, die nachbestellen müssten, werden nicht angerufen, und Ware altert, bis sie abgeschrieben wird. Jede Lücke ist klein. Auf eine Milliarde Umsatz summieren sie sich zu Millionen im Jahr. DemandMatch verbindet die drei und setzt den wertvollsten nächsten Schritt oben auf die Liste jeder Person."], ["Was bringt DemandMatch dem Vertrieb?", "Mehr Umsatz, weil keine Anfrage liegen bleibt und Kunden, die nachbestellen müssten, rechtzeitig einen Anruf bekommen. Bessere Marge, weil jedes Angebot mit Ihren Preisregeln, Fracht und Lager rechnet und Ware verkauft wird, bevor sie altert, statt abgeschrieben zu werden. Weniger Kapital im Bestand. Und weniger Handarbeit: Lesen, Abgleichen und Angebot schreiben laufen automatisch, Ihr Team hat mehr Zeit für Kunden."], ["Welchen Wert kann ein Distributor mit 1,2 Mrd. € Umsatz erwarten?", "Bei 1,2 Mrd. € Umsatz, 12 % Bruttomarge und 12 % Lagerbestand rechnen wir mit 2,4 Mio. € (vorsichtig) bis 6,9 Mio. € (ambitioniert) pro Jahr: aus besserer Marge, mehr Aufträgen, vermiedenen Abschreibungen, geringeren Lagerkosten und Fracht. Dazu kommen einmalig 5 bis 15 Mio. € frei werdende Liquidität aus Bestand. Der vorsichtige Fall setzt wenig voraus: Nach einer Preisrunde sind die Preise zwei Tage früher umgestellt, bei einem durchschnittlichen Auftrag von 10.000 € kommen etwa 1,5 Aufträge pro Person im Vertrieb und Jahr dazu, und 3,5 % des Bestands finden früher einen Käufer. 20 % Abschlag für Überschneidungen sind schon abgezogen. Frei werdende Vertriebszeit weisen wir getrennt aus. Im Rechner auf dieser Seite lässt sich jede Annahme für Ihr eigenes Geschäft anpassen."], ["Was kostet DemandMatch?", "Fit-Check und Potenzialanalyse kosten Sie nichts. Die drei Wochen der Potenzialanalyse sind unsere Investition; von Ihnen brauchen wir nur einen lesenden Datenauszug. Für den Pilot über 30 Tage bekommen Sie ein festes Angebot, das vom Umfang abhängt. Die Lizenz legen wir fest, nachdem wir den Wert mit Ihren Daten gemessen haben. Sie entscheiden also auf Zahlen, nicht auf einer Preisliste."], ["Wie entsteht der Preis?", "Aus dem Wert, den wir gemeinsam messen, nicht aus einer Preisliste. Großhändler und Distributoren unterscheiden sich zu stark in Größe, Systemen und Umfang, als dass ein Preis für alle fair wäre. In der Potenzialanalyse halten beide Seiten schriftlich fest, wie es heute läuft und wie wir rechnen, mit Ihren Daten. Auf diesem gemessenen Wert legen wir die Lizenz fest. Sie ist deshalb immer nur ein kleiner Teil davon und steht für ein Jahr fest. Bei jeder Verlängerung messen wir neu."], ["Wie entscheidet DemandMatch, was zuerst kommt?", "Nach dem Rohertrag, um den es geht. Dann wiegt jede Aufgabe mehr, je dringender sie ist: ein Kunde wartet, ein reserviertes Angebot läuft bald ab, Ware altert oder liegt über Bedarf, ein Marktpreis bewegt sich, Ihre Geschäftsleitung will eine Produktlinie wachsen sehen, ein strategischer Kunde. Jede Zeile sagt, warum sie dort steht. Die KI liest Anfragen und schreibt Text; sie legt nie eine Menge, einen Preis oder ein Datum fest. Die kommen aus Ihren Daten und Ihren Regeln."], ["Mit welchen Systemen arbeitet DemandMatch?", "DemandMatch liest aus den Systemen, die Sie schon nutzen: SAP direkt oder ein Data Warehouse wie Snowflake, Microsoft 365 für das gemeinsame Vertriebspostfach, Ihr CRM über einen lesenden Export. Andere ERP- und CRM-Systeme binden wir genauso an, über einen Auszug oder Ihr Data Warehouse. Nichts wird ersetzt, es gibt keine Migration."], ["Schickt DemandMatch selbst Angebote an Kunden?", "Nein. DemandMatch bereitet vor, ein Mensch entscheidet. Kein Angebot und keine E-Mail geht raus, bevor Ihr Vertrieb es gesehen und freigegeben hat. Ist DemandMatch bei einer Anfrage unsicher, rät es nicht: Die Anfrage wird zum Ansehen markiert, mit dem Grund in Worten."], ["Was passiert mit unseren Daten?", "Kein Systemwechsel, kein Großprojekt. DemandMatch liest aus ERP, CRM und Postfach. Zurück legt es nur Entwürfe in Ihr Postfach, die Ihr Team selbst abschickt. Mehr, etwa ein freigegebenes Angebot direkt in SAP anlegen, schalten wir nur ein, wenn Sie es wollen. Ihre Daten bleiben, wo sie sind. Anbindung und Zugriffsrechte legen wir gemeinsam mit Ihrer IT fest. Vor dem Pilot bekommen Sie einen Auftragsverarbeitungsvertrag nach Art. 28 DSGVO und ein Informationspaket für Ihren Betriebsrat."], ["Bewertet DemandMatch einzelne Mitarbeitende?", "Nein. Es gibt keine Rangliste von Personen, keine Bearbeitungszeiten je Person und keine Quoten je Person. Berichte zeigen Teams, nicht Einzelne. DemandMatch soll Ihren Leuten beim Verkaufen helfen, nicht sie überwachen."], ["Wie fängt man an?", "Mit einem kostenlosen Fit-Check: Sie schicken uns Name, Unternehmen und E-Mail, und wir prüfen, ob es passt, bevor jemand Zeit investiert. Dann eine Potenzialanalyse auf den Daten eines Bereichs und ein Pilot von 30 Tagen auf Ihren echten Daten, für eine Produktlinie und ein Team, mit vorab schriftlich vereinbarten Erfolgskriterien. Woche 1: lesend verbinden. Woche 2: Ihre echten Anfragen gegen Ihren echten Bestand abgleichen, mit Ihren Regeln zu Marge und Kunden. Woche 3 und 4: Ihr Team arbeitet damit, und wir messen gemeinsam, was es bringt."], ["Wer steht hinter DemandMatch?", "DemandMatch wurde in Berlin von Bing Cai (CEO, Staff Forward Deployed Engineer) und Richard von Waldow (GTM, Enterprise Partnerships) gegründet. Kontakt: hello@demandmatch.io."]],
      meta_desc: 'Exponentielles Wachstum bei Umsatz und Marge: DemandMatch gleicht Ihren Bestand automatisch mit dem Bedarf Ihrer Kunden ab. Software für Großhändler, Handelshäuser und Distributoren ab 1 Mrd. € Umsatz.',
      bd_h: "Die Geschäftsführung gibt die Zahl vor.<br><span class=\"mute\">Jedes Angebot folgt ihr.</span>", bd_p: "DemandMatch operationalisiert das Ziel: Jeden Morgen weiß jede Person im Vertrieb, wen sie anruft, was sie anbietet und zu welchem Preis.", bd_pts: [["Operationalisiert", "Das Ziel steckt in jedem Vorschlag, nicht in einer Präsentation."], ["Das ganze Team", "Alle im Vertrieb arbeiten am selben Tag auf dieselbe Zahl hin."], ["Wie ein CFO", "Ihr Vertrieb handelt, wie Finance es würde, ohne Finanzhintergrund."]], bd_ex: "Die Polymerpreise fallen. Der Umsatz fällt mit, aber bei gleichen Euro pro Tonne bleibt der Rohertrag stabil. Wer nach Umsatz steuert, schickt das Team in die falsche Richtung. Das kann niemand von Hand für jeden Kunden nachrechnen; die Engine tut es.", bd_t: ["Rohertrag", "Rohertrag pro Person", "Liquidität im Bestand"], bd_stage: ["Ziel der Geschäftsführung · einmal im Jahr", "DemandMatch", "07:00", "Heute erledigt"], bd_engine: "Matching-Engine", bd_engine_s: "Bestand · Bedarf · Preise · Marge", bd_people: [["Lena", "Innendienst"], ["Jonas", "Account Executive"], ["Aylin", "Außendienst"], ["Marc", "Innendienst"]], bd_cases: [{"goal": "180 Mio. € → 200 Mio. €", "now": "183,4 Mio. € bisher", "end": "200 Mio. €", "pct": 17, "acts": [["Hanse Closures anrufen: 24 t PP zu 1.480 €/t", "+3.500 €"], ["Medplast 6 t PA66 aus dem Lager Hamburg anbieten", "+3.100 €"], ["Staffelpreis bei Nordpack um 25 €/t anheben", "+1.900 €"], ["18 t HDPE Überbestand an Weser verkaufen", "+1.400 €"]], "done": "+9.900 € Rohertrag", "done_s": "4 von 4 von einem Menschen freigegeben und versendet"}, {"goal": "450.000 € → 500.000 €", "now": "458.500 € bisher", "end": "500.000 €", "pct": 17, "acts": [["Drei vorbereitete Angebote vor 9 Uhr freigeben", "+4.800 €"], ["Hanse Closures anrufen: 24 t PP zu 1.480 €/t", "+3.500 €"], ["Nordpack die vorbereitete Preisliste schicken statt hinzufahren", "+1.900 €"], ["Sechs Dokumentenanfragen mit einer Freigabe beantworten", "2 Std. gespart"]], "done": "+10.200 € Rohertrag", "done_s": "mit demselben Team, 5 Stunden Suchen gespart"}, {"goal": "150 Mio. € → 130 Mio. €", "now": "146,2 Mio. € heute", "end": "130 Mio. €", "pct": 19, "acts": [["Hanse Closures zuerst 12 t PP aus Altbestand anbieten", "−17.800 €"], ["PA66 im Zulauf bei Medplast platzieren, bevor es ankommt", "−20.400 €"], ["9 t ABS, 240 Tage im Lager, bei Nordpack abbauen", "−13.300 €"], ["18 t HDPE Überbestand an Weser verkaufen", "−22.500 €"]], "done": "74.000 € weniger im Bestand gebunden", "done_s": "4 von 4 von einem Menschen freigegeben und versendet"}], bd_back: "Wird auf das Ziel angerechnet", bd_sample: "Beispieldaten",
      // the value calculator's levers (roi-model.js, roi.js): names, explanations, formulas in words, owners, pilot metrics
      roi_tags: {"hard":"Hart","cash":"Liquidität","soft":"Weich"},
      roi_grp: {"A":"Marge pro Tonne","B":"Mehr Aufträge","C":"Bestand","D":"Kosten"},
      roi_own: {"fin":"Finanzen","sales":"Vertriebsleitung","ctrl":"Controlling","pricing":"Pricing","pm":"Produktmanagement","log":"Logistik","hr":"Personal und Vertriebsleitung","mgmt":"Geschäftsführung","fixed":"Fester Wert, anpassbar"},
      roi_lv: {"a1":{"n":"Preisrunden schneller umsetzen","k":"{v} früher","x":"Erhöht ein Produzent die Preise, tragen offene Angebote noch die alten Kosten. Jeder Tag Verzögerung ist Marge, die nicht zurückkommt.","f":"Tonnen pro Arbeitstag × Anteil in offenen Angeboten × gewonnene Tage × Erhöhung pro Tonne × Preiserhöhungen pro Jahr","m":"Tage von der Preismitteilung des Produzenten bis zum neu bepreisten Angebot, vorher und im Pilot"},"a2":{"n":"Abverkauf vor Preissenkungen","k":"{v} des Bestands","x":"Senkt ein Produzent die Preise, verliert Ware zum alten Einkaufspreis an Wert. DemandMatch bringt diese Ware früher zum passenden Bedarf, bevor die Senkung greift.","f":"Tonnen im Bestand × vor der Senkung verkaufter Anteil × Preisrückgang pro Tonne × Preissenkungen pro Jahr","m":"Tonnen betroffener Ware, die im Fenster vor einer angekündigten Preissenkung verkauft wurden"},"a3":{"n":"Preisuntergrenzen einhalten","k":"{v} unter der Grenze","x":"Ein Teil der Angebote geht unter der internen Untergrenze raus. DemandMatch rechnet Ihre Preisregeln in jeden Angebotsentwurf ein.","f":"Tonnen pro Jahr × Anteil unter der Untergrenze × durchschnittlicher Abstand pro Tonne × zurückgeholter Anteil","m":"Anteil der Angebote unter der Untergrenze, vorher und im Pilot"},"a4":{"n":"Sortenmix","k":"{v} der Aufträge","x":"Für manche Anfragen gibt es eine gleichwertige Sorte mit besserer Marge: vom Exklusivlieferanten oder aus eigenem Bestand statt als Streckengeschäft.","f":"Aufträge pro Jahr × Anteil mit gewechselter Sorte × Margenunterschied pro Auftrag","m":"Angenommene Alternativen mit höherer Marge pro Monat"},"b1":{"n":"Schnellere Antworten auf Anfragen","k":"{v} zu spät beantwortet","x":"Bei Polymeren gewinnt oft das erste belastbare Angebot. Manche Anfragen gehen heute nur verloren, weil die Antwort zu spät kam.","f":"Angebote pro Jahr × Anteil, der wegen später Antwort verloren geht × davon zurückgeholt × Abschlussquote × Rohertrag pro Auftrag","m":"Mittlere Zeit von der Anfrage bis zum Angebot, dazu die Abschlussquote bei schnellen und bei langsamen Antworten"},"b2":{"n":"Nachfassen von Angeboten","k":"{v} ohne Nachfassen","x":"Ein Teil der Angebote wird nie nachgefasst, weil das Team ausgelastet ist. DemandMatch legt jedes offene Angebot zum Nachfassen vor.","f":"Angebote pro Jahr × Anteil ohne Nachfassen × Plus bei der Abschlussquote in Prozentpunkten × Rohertrag pro Auftrag","m":"Anteil der Angebote mit Nachfassen und Abschlussquote der nachgefassten Angebote"},"b3":{"n":"Rückgewinnung ruhender Kunden","k":"{v} reaktiviert","x":"Kommt Ware, die zu den früheren Käufen eines ruhenden Kunden passt, ruft ihn jemand an.","f":"Aktive Kunden × Anteil ruhender Kunden × Reaktivierungsquote × Rohertrag pro reaktiviertem Kunden und Jahr","m":"Kontaktierte und reaktivierte ruhende Kunden"},"b4":{"n":"Zusatzgeschäft mit Bestandskunden","k":"{v} schließen ab","x":"Kunden, die eine Sorte kaufen, aber nicht das passende Compound oder Additiv.","f":"Aktive Kunden × Anteil mit Potenzial × Abschlussquote × Rohertrag pro neuer Produktlinie und Jahr","m":"Gesendete und gewonnene Zusatzangebote"},"b5":{"n":"Kunden halten","k":"{v} gehalten","x":"Kunden, die bleiben, weil Antworten schneller kommen und nichts liegen bleibt.","f":"Aktive Kunden × gefährdeter Anteil pro Jahr × davon gehalten × Rohertrag pro Kunde und Jahr","m":"In 30 Tagen nicht messbar. Deshalb ist dieser Hebel standardmäßig aus."},"c1":{"n":"Vermiedene Abschreibungen","k":"{v} früher abverkauft","x":"Alte Ware wird auf den niedrigeren Wert aus Anschaffungskosten und Marktpreis abgeschrieben. Nach HGB läuft das in der Regel über den Materialaufwand und trifft den Rohertrag direkt. Mit den Standardwerten werden pro Jahr 3 % des Bestandswerts abgeschrieben (15 % alte Ware × 20 %). Prüfen Sie das gegen Ihre tatsächlichen Abschreibungen.","f":"Bestandswert × Anteil älter als 180 Tage × jährliche Abschreibung auf alte Ware × früher abverkaufter Anteil","m":"Tonnen alter Ware, die im Pilot zugeordnet und verkauft wurden"},"c2":{"n":"Geringere Lagerkosten","k":"{v} früher verkauft","x":"Ware, die früher einen Käufer findet, kostet kein Lager mehr. Hier zählen nur Lager, Umschlag und Versicherung, und nur, was wirklich wegfällt: Im eigenen Lager sind die Kosten fix, dort wird nichts gespart. Die Kapitalkosten stehen getrennt bei der Zinsersparnis.","f":"Bestandswert × früher verkaufter Anteil × Lagerkosten pro Jahr","m":"Früher verkaufter Bestand in Tonnen und die Lagertage dieser Ware"},"c3":{"n":"Zinsersparnis auf frei werdende Liquidität","k":"{v} Zins","x":"Frei werdende Liquidität muss nicht mehr finanziert werden. Das steht unter dem EBIT, im Finanzergebnis. Es fällt jedes Jahr an, solange der Bestand niedriger bleibt.","f":"Frei werdende Liquidität × Finanzierungszins","m":"Bestandswert zu Beginn und am Ende des Pilots"},"d1":{"n":"Frachtbündelung","k":"{v} weniger Fracht","x":"Zuordnung aus dem nächstgelegenen Lager und besser ausgelastete Lkw.","f":"Aufträge pro Jahr × Fracht pro Auftrag × Ersparnis","m":"Frachtkosten pro Tonne bei zugeordneten Aufträgen"},"d2":{"n":"Vermiedene Neueinstellungen","k":"{v} Stellen","x":"Frei werdende Stunden sind nur dann eine harte Ersparnis, wenn sie bereits geplante Einstellungen ersetzen. Deshalb steht hier standardmäßig null.","f":"Vermiedene geplante Einstellungen × Vollkosten pro Person","m":"Geplante Stellen laut Personalplanung, die nicht besetzt werden müssen"}},
      roi_i: {"rev":"Jahresumsatz","gm":"Bruttomarge","stock":"Lagerbestand, in % vom Umsatz","people":"Mitarbeitende in Vertrieb und Innendienst","order":"Durchschnittlicher Auftragswert","price":"Durchschnittlicher Verkaufspreis pro Tonne","acc":"Aktive Kunden","inq":"Aufträge, die mit einer Anfrage oder einem Angebot beginnen","win":"Abschlussquote bei Angeboten","wd":"Arbeitstage pro Jahr","scope":"Umfang: Anteil des Geschäfts mit DemandMatch","a1open":"Anteil des Tagesvolumens in offenen Angeboten","a1days":"Tage, die Preise früher umgestellt sind","a1inc":"Erhöhung pro Tonne","a1n":"Preiserhöhungen pro Jahr","a2share":"Anteil, der vor der Senkung verkauft wird","a2drop":"Preisrückgang pro Tonne","a2n":"Preissenkungen pro Jahr","a3below":"Volumen, das unter der Untergrenze angeboten wird","a3gap":"Durchschnittlicher Abstand zur Untergrenze","a3rec":"Davon zurückgeholt","a4share":"Aufträge mit gewechselter Sorte","a4diff":"Margenunterschied pro Auftrag","b1lost":"Angebote, die wegen später Antwort verloren gehen","b1rec":"Davon zurückgeholt","b2none":"Angebote ohne Nachfassen","b2lift":"Plus bei der Abschlussquote","b3dorm":"Ruhende Kunden","b3react":"Reaktivierungsquote","b3gp":"Rohertrag pro reaktiviertem Kunden und Jahr","b4elig":"Kunden mit Potenzial für eine weitere Produktlinie","b4conv":"Abschlussquote","b4gp":"Rohertrag pro neuer Produktlinie und Jahr","b5risk":"Gefährdete Kunden pro Jahr","b5kept":"Davon gehalten","b5gp":"Rohertrag pro Kunde und Jahr","haircut":"Abschlag für Überschneidungen","c1aged":"Bestand älter als 180 Tage","c1rate":"Jährliche Abschreibung auf alte Ware","c1clear":"Davon früher abverkauft","freed":"Bestand, der früher einen Käufer findet","store":"Variable Lagerkosten pro Jahr (pro Palette oder Tonne bezahlt)","fin":"Finanzierungszins","d1cost":"Fracht pro Auftrag","d1save":"Ersparnis","d2hires":"Vermiedene geplante Einstellungen","pcost":"Vollkosten pro Person und Jahr","time":"Frei werdende Zeit pro Person im Vertrieb"},
      roi_dv: [["T","Tonnen pro Jahr","Umsatz ÷ Verkaufspreis pro Tonne"],["N","Aufträge pro Jahr","Umsatz ÷ Auftragswert"],["GPO","Rohertrag pro Auftrag","Auftragswert × Bruttomarge"],["S","Bestandswert","Umsatz × Lagerbestand in %"],["ST","Tonnen im Bestand","Bestandswert ÷ Einstandspreis pro Tonne"],["O","Angebote pro Jahr","Aufträge × Anteil mit Angebot ÷ Abschlussquote"]],
      roi_un: {"t":"t","tday":"t pro Tag","day":["Tag","Tage"],"pts":"Punkte","x":"pro Jahr","orders":"Aufträge","offers":"Angebote","acc":"Kunden","fte":"Vollzeitstellen","k":"Tsd."},
      roi_u: {"fold_open":"Alle aufklappen","ledger":"Alle 14 Hebel im Detail","fold_close":"Alle zuklappen","lead":"Woher der Wert kommt: 14 Hebel in vier Gruppen. Jede Zahl kennt jemand in Ihrem Haus.","more":"Mehr Angaben","less":"Weniger Angaben","derived":"Abgeleitet","derived_s":"Diese Werte folgen aus Ihrem Profil. Jeder Hebel rechnet damit.","whole":"Ganzes Unternehmen","pilot":"Pilot-Einheit","scope_l":"Umfang","value_scope":"Wert im Pilotumfang","def":"Standard: {v}","changed":"geändert","reset":"Zurücksetzen","reset_all":"Alle zurücksetzen","kept":"Ihre eigenen Werte bleiben erhalten.","calc":"Rechnung","formula":"Formel","owner":"Wer kennt die Zahl","metric":"Im Pilot gemessen","count":"{n} einrechnen","on":"eingerechnet","off":"aus","hair_s":"{p} auf Marge pro Tonne und Mehr Aufträge","hair_tip":"Schnellere Antworten und Nachfassen betreffen verschiedene Angebote (neue Anfragen und bereits gesendete Angebote), und Preisuntergrenzen greifen außerhalb von Preisrunden. Trotzdem überschneidet sich einiges. Wir ziehen das ab, bevor Sie danach fragen.","hard":"Wert pro Jahr, nur harte Hebel","high":"Das sind {x} des Rohertrags, mehr, als wir zu messen erwarten. Prüfen Sie die Annahmen, die Sie verstellt haben.","implied":"Das entspricht etwa +{r} Umsatz und +{p} Prozentpunkten Marge.","implied2":"Das sind {o} zusätzliche Aufträge pro Person im Vertrieb und Jahr und {m} mehr Marge auf einen durchschnittlichen Auftrag.","beside":"Daneben, nie addiert","liq":"Frei werdende Liquidität, einmalig","int":"Zinsersparnis pro Jahr","cap_hires":"Vermiedene Einstellungen sind abgezogen, damit nichts doppelt zählt.","scope_line":"Umfang: {x} des Geschäfts","check":"Für die Potenzialanalyse","check_h":"Checkliste für die Potenzialanalyse","check_s":"Jede Annahme mit ihrem aktuellen Wert, der Person, die die Zahl kennt, und dem, was wir im Pilot messen.","c_cols":["Annahme","Wert","Standard","Wer kennt die Zahl"],"c_metric":"Im Pilot gemessen","p_h":"Potenzialrechnung","p_company":"Unternehmensprofil","p_totals":"Ergebnis","p_levers":"Die Hebel","p_cols":["Hebel","Wert pro Jahr","Art","Wer kennt die Zahl","Im Pilot gemessen"],"p_changed":"Annahmen, die vom Standard abweichen","p_none":"Keine. Alle Annahmen stehen auf dem Standard.","p_was":"Standard {v}","p_method":"So rechnen wir","p_wait":"Wert pro Monat, voll angelaufen","p_own":"Mit Ihren Zahlen","p_cases":["Vorsichtig gerechnet","Ambitionierter Fall"],"foot":"Beispielrechnung. Alle Werte sind Annahmen, bis sie in der Potenzialanalyse mit Ihren Daten gemessen sind."},
      roi_eyebrow: "Potenzialrechner", roi_film: "So nutzen Sie den Rechner", roi_steps_s: "Die 9 Schritte zum Nachlesen", roi_film_len: "0:50 · Englisch", roi_film_steps: ["Drei Zahlen zu Ihrem Unternehmen eingeben. Der Rest des Profils steht unter „Mehr Angaben“.","Ihren Wert pro Jahr ablesen, vorsichtig gerechnet.","Liquidität aus Bestand fällt einmal an. Sie wird nie addiert.","Einen Hebel öffnen. Dort steht, wer in Ihrem Haus die Zahl kennt.","Auf „Ambitioniert“ wechseln zeigt, was möglich ist.","„Woher der Wert kommt“ zeigt die Hebel und den Abschlag.","Oder jede Annahme selbst verstellen.","Link schicken oder PDF drucken.","In der Potenzialanalyse messen wir diese Zahlen mit Ihren eigenen Daten."], roi_h: "Was es pro Jahr wert ist.<br><span class=\"mute\">14 Hebel bewegen Umsatz, Marge und Bestand.</span>",
      roi_sub: "Umsatz, Marge und Bestand sind das Ergebnis. Was sie bewegt, sind 14 Hebel: schneller antworten, jedes Angebot nachfassen, Bestand vor der Abschreibung verkaufen und mehr. Jeder Hebel hat einen Regler, nach Wert sortiert, mit seinem Standardwert und mit der Person in Ihrem Haus, die die Zahl kennt. Ohne E-Mail-Adresse.",
      roi_presets: ["Vorsichtig","Ambitioniert"], roi_presets_label: "Annahmen", roi_g1: "Ihr Unternehmen", 
      
      
      
      
      
      roi_time_v: "{n} Minuten am Tag", roi_time_h: "{p} eines 8-Stunden-Tags, getrennt ausgewiesen", roi_people_u: "Personen", roi_memo: "Potenzialrechnung",
      roi_memo_rev: "{r} Umsatz", roi_memo_scope: "{x} im Umfang",
      roi_verdict: ["Vorsichtig gerechnet <b>{v}</b> pro Jahr. Voll angelaufen sind das rund <b>{w}</b> pro Monat.","Im ambitionierten Fall <b>{v}</b> pro Jahr. Voll angelaufen sind das rund <b>{w}</b> pro Monat.","Mit Ihren Zahlen <b>{v}</b> pro Jahr. Voll angelaufen sind das rund <b>{w}</b> pro Monat."],
      roi_value: "Wert pro Jahr", roi_value_s: "vorsichtig {a} · ambitioniert {b}", roi_cash: "Frei werdende Liquidität aus Bestand", roi_cash_s: "einmalig, nicht im Jahreswert enthalten", roi_levers: "Woher der Wert kommt",
      roi_dir: ["Bedarf findet Bestand","Bestand findet Bedarf"], roi_cap: "Frei werdende Kapazität", roi_cap_s: "≈ {f} Vollzeitstellen, Wert {v} pro Jahr",
      roi_cap_in: "Zu 25 % einrechnen", roi_cap_on: "davon {v} im Wert pro Jahr", roi_years: ["Jahr 1","Jahr 2","Jahr 3"], roi_t_val: "Wert", roi_t_cum: "Kumuliert",
      roi_out: "Das erste Jahr zählt zur Hälfte, weil der Anlauf Zeit braucht. Abschreibungen sind enthalten. Kundenbindung ist enthalten, aber standardmäßig aus, weil sie sich in 30 Tagen nicht messen lässt.", roi_link: "Link mit meinen Zahlen kopieren",
      roi_copied: "Link kopiert", roi_print: "Als PDF drucken", roi_free: "Ohne E-Mail-Adresse. Der Link enthält nur Ihre Zahlen.", roi_mini: ["Wert pro Jahr","Liquidität"],
      roi_note: "Eine Schätzung, kein Versprechen. In der Potenzialanalyse messen wir genau diese Hebel mit Ihren eigenen Daten. Erst danach sprechen wir über den Preis.", 
      roi_how: "So rechnen wir",
      roi_formulas: ["Aus Ihrem Profil abgeleitet: Tonnen = Umsatz ÷ Verkaufspreis pro Tonne. Aufträge = Umsatz ÷ Auftragswert. Rohertrag pro Auftrag = Auftragswert × Bruttomarge. Bestandswert = Umsatz × Lagerbestand in %. Tonnen im Bestand = Bestandswert ÷ (Verkaufspreis × (1 − Bruttomarge)). Angebote = Aufträge × Anteil mit Angebot ÷ Abschlussquote.","Personen im Vertrieb und aktive Kunden starten im Verhältnis zu Ihrem Umsatz (400 Personen und 6.000 Kunden bei 1,2 Mrd. €), bis Sie sie selbst setzen.","A Marge pro Tonne. Preisrunden = Tonnen pro Arbeitstag × Anteil in offenen Angeboten × gewonnene Tage × Erhöhung pro Tonne × Preiserhöhungen pro Jahr.","Abverkauf vor Preissenkungen = Tonnen im Bestand × vor der Senkung verkaufter Anteil × Preisrückgang pro Tonne × Preissenkungen pro Jahr.","Preisuntergrenzen = Tonnen × Anteil unter der Untergrenze × Abstand pro Tonne × zurückgeholter Anteil.","Sortenmix = Aufträge × Anteil mit gewechselter Sorte × Margenunterschied pro Auftrag.","B Mehr Aufträge. Schnellere Antworten = Angebote × Anteil, der wegen später Antwort verloren geht × davon zurückgeholt × Abschlussquote × Rohertrag pro Auftrag.","Nachfassen = Angebote × Anteil ohne Nachfassen × Plus bei der Abschlussquote in Prozentpunkten × Rohertrag pro Auftrag.","Ruhende Kunden = aktive Kunden × ruhender Anteil × Reaktivierungsquote × Rohertrag pro Kunde.","Zusatzgeschäft = aktive Kunden × Anteil mit Potenzial × Abschlussquote × Rohertrag pro neuer Produktlinie.","Kunden halten = aktive Kunden × gefährdeter Anteil × davon gehalten × Rohertrag pro Kunde. Standardmäßig aus.","Abschlag für Überschneidungen = 20 % auf die Summe aus A und B. Er steht als eigene Zeile da und lässt sich verstellen.","C Bestand. Vermiedene Abschreibungen = Bestandswert × Anteil älter als 180 Tage × jährliche Abschreibung × früher abverkaufter Anteil.","Geringere Lagerkosten = Bestandswert × früher verkaufter Anteil × Lagerkosten pro Jahr (nur Lager, Umschlag, Versicherung).","Frei werdende Liquidität = Bestandswert × früher verkaufter Anteil. Sie fällt einmal an. Zinsersparnis = frei werdende Liquidität × Finanzierungszins. Beide stehen neben dem Jahreswert, nie darin.","D Kosten. Frachtbündelung = Aufträge × Fracht pro Auftrag × Ersparnis. Vermiedene Neueinstellungen = vermiedene geplante Einstellungen × Vollkosten pro Person, standardmäßig null.","Wert pro Jahr = (A + B) abzüglich Abschlag + vermiedene Abschreibungen + Lagerkosten + Fracht + vermiedene Neueinstellungen. Es zählen nur harte Hebel.","Der Wert pro Jahr ist die Wirkung auf das Betriebsergebnis vor den Kosten für DemandMatch. Marge pro Tonne, mehr Aufträge und vermiedene Abschreibungen erhöhen den Rohertrag; Lager, Fracht und vermiedene Einstellungen senken Kosten. Zusätzliche Aufträge zählen mit ihrem Rohertrag; die Kosten, sie abzuwickeln, sind nicht abgezogen.","Hart, Liquidität und Weich werden nie vermischt. Liquidität und Zinsersparnis stehen daneben. Frei werdende Kapazität = Mitarbeitende × frei werdende Zeit × Kosten pro Person, abzüglich vermiedener Einstellungen. Wenn Sie sie einrechnen, gehen 25 % davon in den Wert ein.","Umfang: Rechnen Sie nur eine Pilot-Einheit, verkleinern sich Umsatz, Kunden und Mitarbeitende um diesen Anteil. Jeder Hebel steht dann im Pilotumfang.","Jahr 1 bringt 50 % des Werts (Anlauf), Jahr 2 und 3 je 100 %. Wert pro Monat, voll angelaufen = Wert pro Jahr ÷ 12; in Jahr 1 ist ein Monat halb so viel wert.","Zur Gegenprobe: zusätzlicher Umsatz in % = Rohertrag aus B nach Abschlag ÷ Bruttomarge ÷ Umsatz. Margenplus in Prozentpunkten = A nach Abschlag ÷ Umsatz.","Abschreibungen sind enthalten. Kundenbindung ist enthalten, aber standardmäßig aus, weil sie sich in 30 Tagen nicht messen lässt."],
      roi_static: "Beispiel für einen Distributor mit 1,2 Mrd. € Umsatz, 12 % Bruttomarge, 12 % Lagerbestand, 400 Personen im Vertrieb, 6.000 aktiven Kunden, einem durchschnittlichen Auftrag von 10.000 € und einem Verkaufspreis von 1.800 € pro Tonne. Vorsichtig: 2,4 Mio. € pro Jahr, nur aus harten Hebeln. Marge pro Tonne 786 Tsd. €, mehr Aufträge 924 Tsd. €, davon 20 % Abschlag für Überschneidungen (342 Tsd. €), dazu Bestand 684 Tsd. € und Fracht 300 Tsd. €. Das entspricht etwa 0,5 % mehr Umsatz und 0,05 Prozentpunkten Marge, also 1,5 zusätzlichen Aufträgen pro Person im Vertrieb und Jahr. Ambitioniert: 6,9 Mio. € pro Jahr (etwa 1,2 % mehr Umsatz und 0,25 Prozentpunkte Marge). Daneben, nie addiert: einmalig 5,0 Mio. € bis 15,1 Mio. € frei werdende Liquidität aus Bestand, 227 Tsd. € bis 680 Tsd. € Zinsersparnis pro Jahr und 40 bis 80 Vollzeitstellen frei werdende Vertriebszeit.", 
      team: 'Team', role_r: 'GTM, Enterprise Partnerships', role_b: 'CEO, Staff Forward Deployed Engineer',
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
      s_lead: "DemandMatch liest jede Kundenanfrage, prüft Bestand und Preis in Ihren Systemen und schreibt die Antwort. Ihr Team prüft und sendet.",
      s_tag: "SOFTWARE FÜR DEN VERTRIEB IM B2B-HANDEL",
      s_cta_video: "Video ansehen, 1 Minute",
      s_nav_video: "Video",
      s_nav_product: "Produkt",
      s_nav_before: "Was es ist",
      s_nav_value: "Was sich ändert",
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
      p_h1: "So arbeitet das Produkt.",
      try_ask_h: "Fit-Check anfragen",
      try_film_label: "Film: DemandMatch mit Beispieldaten",
      try_ask_s: "Wir schicken Ihnen Ihren eigenen Link zum ganzen Produkt, mit Beispieldaten.",
      try_ask_name: "Name",
      try_ask_co: "Unternehmen",
      try_ask_mail: "Geschäftliche E-Mail",
      try_ask_go: "Fit-Check anfragen",
      try_ask_need: "Bitte Name, Unternehmen und eine gültige E-Mail angeben.",
      try_ask_sent: "Ihr E-Mail-Programm öffnet sich mit der Anfrage. Schicken Sie sie ab, wir melden uns mit einem Termin.",
      try_ask_subject: "DemandMatch: Fit-Check",
      try_ask_body: "Ich möchte einen Fit-Check anfragen.",
      s_try_note: "Eine kurze Tour mit Beispieldaten.",
      p_end_h: "Mit Ihren eigenen Daten <span class=\"mute\">sieht es noch besser aus.</span>",
      p_end_p: "Im Fit-Check verbinden wir einen Ausschnitt Ihrer Anfragen und Ihres Bestands. Sie sehen Ihre eigene Liste für heute.",
      s_value_h: "Was sich für Ihr Team ändert.<br><span class=\"mute\">Für die Leitung und für jeden im Team.</span>",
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
      s_vid_h: "Von den Gründern erklärt.",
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
      s_d2_ui: ["Preis aus Ihrer Staffel", "Fracht nach Lüdenscheid", "Marge im Preisband", "Anrede: Sie"],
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
      s_auto: ["Anfragen lesen, aus E-Mail, Anhang und CRM", "Kunde, Lieferadresse und Type erkennen", "Bestand und Zulauf prüfen, die Ware reservieren", "Preis aus Preisband, Staffel oder Rahmenvertrag, mit Fracht", "Die Antwort schreiben, auf Deutsch oder Englisch, mit der richtigen Anrede", "Jede Zahl gegen das Angebot prüfen", "Ans Nachfassen erinnern"],
      s_you_h: "Bleibt bei Ihnen",
      s_you: ["Die Beziehung zum Kunden", "Die Freigabe: ohne Sie geht nichts raus", "Der Klick auf Senden, in Ihrem Outlook", "Verhandlung, Reklamation, das Telefonat", "Neue Kunden gewinnen"],
      s_trust_h: "Kein falscher Preis.<br><span class=\"mute\">Nicht beim wichtigsten Kunden.</span>",
      uc4: [['Inbound', [['Anfrage → Angebot', 'Jede Kundenanfrage aus Outlook wird gelesen. Das Angebot steht mit Bestand, Preis und Marge bereit, Sie geben es frei.', [['inbox', 'Anfrage'], ['pq-create', 'Angebot']]], ['Aufträge & Infos', 'Aus der Bestellung wird der Auftrag, bestätigt mit Preisen und Terminen. Datenblätter, Zertifikate und Liefertermine gehen mit der Antwort raus.', [['pq-order', 'Auftrag'], ['service', 'Infos']]]]], ['Outbound', [['Bestand verkaufen', 'Überbestand findet die Kunden, die ihn brauchen. Knappe Ware geht an die Aufträge mit der besten Marge.', [['outbound', 'Demand Match'], ['push', 'Push-Produkte'], ['scarce', 'Knappe Ware']]], ['Kein Kunde vergessen', 'Offene Angebote werden nachgefasst. Ruhige Stammkunden hören von Ihnen, bevor sie woanders kaufen.', [['pq-out', 'Nachfassen'], ['checkin', 'Check-ins']]]]]],
      s_uc_k: "Im Produkt",
      s_nav_cases: "Anwendungen",
      s_uc_img: "de",
      s_uc_h: "Jeder Schritt im Innendienst. <span class=\"mute\">In einem Produkt.</span>",
      s_uc_lead: "Inbound beantwortet, was Kunden anfragen. Outbound findet, wer als Nächstes kaufen sollte. Jede Karte ist ein Bildschirm aus dem echten Produkt, mit Beispieldaten.",
      s_uc_open: "Im Produkt öffnen",
      s_uc_prev: "Vorherige Anwendung",
      s_uc_next: "Nächste Anwendung",
      s_uc_alt: "Bildschirm aus DemandMatch: ",
      s_uc: [["Inbound", [["inbox", "Posteingang", "Produktanfragen, Dokumentanfragen und Lieferfragen aus Outlook in einer Liste, jede gelesen und nach dem Rohertrag sortiert, um den es geht."], ["pq-create", "Angebote", "Entworfen aus Lager und Zulauf. Die Zahlen kommen aus Ihren Regeln, nie aus der KI, und Freigeben bleibt gesperrt, solange eine nicht stimmt."], ["pq-out", "Nachfassen", "Angebote beim Kunden melden sich an dem Tag, an dem sie fällig sind: per E-Mail oder Anruf."], ["pq-order", "Aufträge", "Abrufe und angenommene Angebote geprüft und in SAP angelegt. Die Bestätigung geht an den Kunden."], ["service", "Info-Anfragen", "Datenblätter, Liefertermine und technische Fragen aus Ihren Systemen beantwortet. Aus einer ETA-Änderung wird ein Update."]]], ["Outbound", [["outbound", "Demand Match", "Jeder Kunde gegen seinen eigenen Bestellrhythmus aus SAP. Wer überfällig ist, ist heute einen Anruf wert."], ["checkin", "Check-ins", "Wer seit Wochen nichts von Ihnen gehört hat, bekommt einen kurzen Anruf oder eine E-Mail, mit einem Anlass zum Reden."], ["push", "Push-Produkte", "Überbestand und Ware, die zu lange liegt, jeweils mit den Kunden, die passen, und einer persönlichen E-Mail."], ["scarce", "Knappes Inventar", "Wenn die Nachfrage das Angebot übersteigt: Gedecktes sichern, offen sagen, was fehlt, die nächste Charge anbieten."], ["gpt", "Frag die KI", "Fragen zu Lager, Preisen, Kunden und Gesprächen, beantwortet aus SAP und CRM, jede Antwort mit Quelle."]]]],
      s_trust: [["Die KI schreibt Worte, keine Zahlen.", "Preise, Mengen, Lager und Wochen rechnet der Code aus Ihren Regeln. Die KI formuliert nur den Text drumherum."], ["Freigabe gesperrt, solange etwas nicht stimmt.", "Steht im Entwurf eine Zahl, die nicht im Angebot steht, oder ein Versprechen, das es nicht gibt, lässt er sich nicht freigeben. Der Grund steht daneben."], ["Marge unter dem Preisband? Dann entscheidet die Teamleitung.", "Unter dem Band geht die Freigabe an die Teamleitung, unter der Untergrenze an das Produktmanagement. Sie sehen sofort, wer freigeben muss."]],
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
      s_roles: [["chart-line-up", "Head of Sales", "Das Team trifft die Zahl, ohne dass Sie jeder Anfrage hinterherlaufen.", ["Keine Anfrage bleibt liegen: Jede steht mit Frist und Wert auf einer Liste.", "Ihre Preisregeln gelten für alle: Preisband, Staffel, Untergrenze, Freigabestufen.", "Knappe Ware wird nach Abrufen, Marge und Ankunft verteilt, als Vorschlag, den das Produktmanagement freigibt.", "Jeder Schritt wird protokolliert. Ein Schalter hält alles an."]], ["lightning", "Vertriebsmitarbeiter", "Mehr Angebote raus. Weniger Abende in Excel.", ["Jeden Morgen eine fertige Liste: vorbereitete Antworten und Nachfassen, nach Frist und Wert.", "Reine Preisanfragen kommen mit fertiger Staffel zurück.", "Fehlt etwas, sagt DemandMatch, was: „Kein Liefertermin genannt“, statt zu raten.", "Sie bleiben in Outlook: Der Entwurf liegt dort, Sie senden."]], ["handshake", "Ihr Kunde", "Bekommt schneller eine Antwort, und sie stimmt.", ["Seine Anfrage bleibt nicht liegen: Der Entwurf steht, bevor jemand sie öffnet.", "Preis, Liefertermin und Datenblatt in einer Antwort, ohne Rückfrage.", "Bestellt er regelmäßig, meldet sich der Vertrieb, bevor er fragen muss."]]],
      s_roles_ui: [[["Marge im Preisband", "Vertrieb"], ["Unter dem Preisband", "Teamleitung"], ["Unter der Untergrenze", "Produktmanagement"]], [["Medplast fragt nur den Preis an", "Staffel"], ["1 t", "1,49 €/kg"], ["3 t", "1,44 €/kg"], ["5 t", "1,42 €/kg"]], [["Sandra Brandt · 09:12", "3 t PP 7032E3 bis KW 4?"], ["Vertrieb · 09:26", "Ja, ab Hamburg, 1,38 €/kg. Angebot anbei."], ["Antwort nach", "14 Min."]]],
      s_nav_req: "Anfragen",
      s_req_tag: "EIN POSTFACH, 20 ARTEN VON ANFRAGEN",
      s_req_h: "Nicht nur Angebote.<br><span class=\"mute\">Alles, was im Vertriebspostfach landet.</span>",
      s_req_lead: "Die meisten Mails an den Vertrieb sind keine Angebotsanfragen. Es geht um ein Zertifikat, ein Datenblatt, einen Liefertermin, einen Preis für einen weiteren Lkw. DemandMatch erkennt, was der Kunde braucht, findet die Antwort in ERP, CRM und Dokumenten und bereitet sie vor.",
      s_req_att: [["Angebot_AN-2026-4738.pdf", "Frachttabelle 2026 · DAP Warschau", "Auftrag A-88412 · 3 Positionen", "Rahmenvertrag RV-07 · Rest 38 t", "Musterauftrag_M-1182.pdf"], ["CoA_Charge_4471.pdf", "TDS_PA6-GF30_DE.pdf", "SDB_PP-H-7032_DE.pdf", "Konformitaet_REACH_RoHS.pdf", "Ursprungszeugnis_EUR1.pdf"], ["ERP · 18 t lagernd, Zulauf KW 3", "Sendung DSV 4471 · Ankunft Do", "AB_A-88412.pdf", "AB_A-88412_neu.pdf", "Stammdaten · Oktabin 1.000 kg"], ["Entwurf · Nachfassen AN-4690", "CoA_Charge_4471.pdf", "PP-H 7035 · 42 t lagernd", "Rechnung_R-2026-1193.pdf", "CRM · Änderung zur Freigabe"]], s_req_att_k: "Anhang oder Quelle",
      s_req: [["Preise und Angebote", [["Preisanfrage", "Das Angebot mit Ihren Preisregeln, Fracht und Marge, bereit zum Versand."], ["Fracht und Incoterms", "Ein Preis DAP Warschau oder FCA Hamburg, aus Ihrer Frachttabelle."], ["Nachbestellung", "„Wie beim letzten Mal“: Positionen und Mengen des letzten Auftrags zum heutigen Preis."], ["Abruf aus dem Rahmenvertrag", "Prüft die Restmenge im Vertrag und bestätigt zum Vertragspreis."], ["Musteranfrage", "Ein Musterauftrag mit Charge, Menge und Lieferadresse, bereit zur Freigabe."]]], ["Dokumente", [["Analysenzertifikat (CoA)", "Findet das Zertifikat genau der gelieferten Charge und hängt es an."], ["Technisches Datenblatt", "Die aktuelle Version für die Type, die der Kunde meint."], ["Sicherheitsdatenblatt", "Das aktuelle SDB in der Sprache des Kunden."], ["Konformitätserklärungen", "REACH, RoHS, Lebensmittelkontakt, Halal oder Koscher: die passende Erklärung zum Produkt."], ["Ursprung und Zoll", "Lieferantenerklärung, Ursprungszeugnis und Zolltarifnummer."]]], ["Lieferung", [["Verfügbarkeit und Lieferzeit", "Bestand, Zulauf und Lieferzeit aus dem ERP, als ein Termin, mit dem der Kunde planen kann."], ["Wo ist meine Ware?", "Auftragsstatus, Spediteur und Ankunftstermin aus Auftrag und Versandpapieren."], ["Auftragsbestätigung", "Die Bestätigung mit Preisen, Mengen und Terminen, gegen die Bestellung geprüft."], ["Termin- oder Mengenänderung", "Prüft, ob der neue Termin geht, und bereitet die geänderte Bestätigung vor."], ["Verpackung und Verladung", "Sackware, Oktabin oder Silo, Palettierung, Ladegewicht: aus den Stammdaten."]]], ["Nach dem Verkauf", [["Nachfassen", "Ein Angebot ohne Antwort seit neun Tagen bekommt einen kurzen Entwurf zum Nachfassen."], ["Reklamation", "Erfasst sie mit Auftrag und Charge, hängt das CoA an und entwirft eine erste Antwort. Die Qualitätssicherung übernimmt."], ["Ersatztype", "Nicht auf Lager oder ausgelaufen: schlägt eine gleichwertige Type vor, die verfügbar ist."], ["Rechnungskopie", "Findet Rechnung oder Lieferschein im ERP und hängt sie an."], ["Neuer Kontakt, neue Adresse", "Bereitet die Änderung im CRM vor. Sie geben sie frei."]]]],
      s_req_note: "Jede Antwort ist ein Entwurf. Sie lesen ihn, ändern ihn bei Bedarf und schicken ihn selbst ab.",
      s_req_more: "Etwas anderes in Ihrem Postfach? Sagen Sie es uns im Fit-Check.",
      s_req_prev: "Vorige Gruppe", s_req_next: "Nächste Gruppe",
      s_req_hint: "Wählen Sie eine Anfrage und sehen Sie, was DemandMatch vorbereitet.",
      s_faq_h: "Fragen aus dem Vertrieb.",
      s_faq: [["Schickt DemandMatch E-Mails von selbst?", "Nein. DemandMatch bereitet Angebote und Antworten vor. Nach Ihrer Freigabe liegt der Entwurf in Outlook, und Sie schicken ihn selbst ab."], ["Ersetzt DemandMatch meinen Job?", "Nein. Es nimmt Ihnen das Suchen, Rechnen und Abtippen ab. Die Kunden, die Verhandlung und die Entscheidung bleiben bei Ihnen."], ["Was, wenn es eine Anfrage falsch versteht?", "Ist DemandMatch unsicher, rät es nicht. Die Anfrage landet unter „Braucht einen Blick“, mit dem Grund in Worten. Und jede Zahl im Entwurf wird gegen das Angebot geprüft, bevor Sie freigeben können."], ["Muss ich ein neues System lernen?", "Kaum. Sie arbeiten mit einer Liste für heute und senden aus Ihrem Outlook. SAP und CRM bleiben, wie sie sind. DemandMatch liest dort nur."], ["Gelten unsere Preisregeln?", "Ja. Die Preise kommen aus Ihren Regeln: Preisband, Staffel, Rahmenvertrag, dazu die Fracht zur Lieferadresse. Liegt die Marge darunter, entscheidet die Teamleitung oder das Produktmanagement."], ["Wie fangen wir an?", "Mit einem kostenlosen Fit-Check. Danach folgen eine Potenzialanalyse und ein Pilot von 30 Tagen auf Ihren echten Daten, für eine Produktfamilie und ein Team. In Woche 3 und 4 arbeitet Ihr Team damit."]],
      s_end_h: "Zeigen Sie es Ihrem Team.<br><span class=\"mute\">Fit-Check anfragen oder gleich ausprobieren.</span>",
      s_end_cfo: "Für die Geschäftsführung: der Potenzialrechner",
      s_tag_b: "Ihre Anfragen", s_tag_s: "Noch nicht beantwortet",
      s_film_label: "Film: ein Vormittag im Vertrieb, erst von Hand, dann mit DemandMatch", s_film_pause: "Film anhalten", s_film_play: "Film abspielen",
      menu_open: "Menü öffnen", menu_close: "Menü schließen", menu_label: "Menü",
      rail_label: "Abschnitte", s_show_all: "Alle {n} zeigen", rail_go: "Zu Karte {n}"
    },
    en: {
      // the whiteboard page (2026-12-13)
      wb_hmk4b: "A window to win share",
      wb_hmk4a: "Competitor out of stock",
      wb_hmk3b: "Lead times and landed cost",
      wb_hmk3a: "Canal closed, port strike, freight rates",
      wb_hmk2b: "Scarce stock goes to the best customers first",
      wb_hmk2a: "Plant outage, force majeure",
      wb_hmk1b: "Falling: sell now. Rising: hold, no discounts",
      wb_hmk1a: "Price trend per product family",
      wb_hsu4b: "What you can sell before it lands",
      wb_hsu4a: "Shipments",
      wb_hsu3b: "What to clear first",
      wb_hsu3a: "Aged stock",
      wb_hsu2b: "The real margin when prices move",
      wb_hsu2a: "Replacement cost vs. book cost",
      wb_hsu1b: "What you can promise, and by when",
      wb_hsu1a: "Free stock, per warehouse",
      wb_hdm4b: "When to get in touch",
      wb_hdm4a: "Quarter end, contract renewals",
      wb_hdm3b: "A reason to call",
      wb_hdm3a: "Their news: new plant, takeover",
      wb_hdm2b: "Terms, and whether to push at all",
      wb_hdm2a: "Their payment behaviour",
      wb_hdm1b: "Expected quantity, and the risk",
      wb_hdm1a: "Their end market",
      wb_hco4b: "Push the supplier you are short on",
      wb_hco4a: "Supplier rebate thresholds",
      wb_hco3b: "Extra weight for those matches",
      wb_hco3a: "Product lines and regions to grow",
      wb_hco2b: "Aged stock gets pushed harder",
      wb_hco2a: "Cash goal",
      wb_hco1b: "The ranking and the approval bands",
      wb_hco1a: "Gross profit target and margin floor",
      wb_hover: "Point at a box to see what it changes in the decision.",
      wb_hx: "What it changes",
      wb_diff_ey: "The engine",
      wb_diff_h: "How it's different from your current systems",
      wb_diff_p: "Four kinds of input. One brain. Your systems only hold the first two.",
      wb_co_k: "Company",
      wb_co_s: "strategy, focus products, margin and cash targets",
      wb_dem_k: "Demand",
      wb_crm: "CRM",
      wb_mail: "Email",
      wb_phone: "Phone",
      wb_text: "SMS",
      wb_sup_k: "Supply",
      wb_erp: "ERP stock",
      wb_wh: "Warehouses",
      wb_price: "Price lists",
      wb_ship: "Shipments",
      wb_mk_k: "Market",
      wb_mk_s: "competitors, supplier prices, shipping routes",
      wb_eng_k: "Match engine",
      wb_eng_tl: "Today's priority list",
      wb_bf_load: "Brain loading …",
      wb_bf_full: "Brain charged",
      wb_bf_go: "Now see the priority list",
      wb_eng_s: "Who asks · what is free · what earns most · does it fit · who approves",
      wb_dec_h: "How the brain decides",
      wb_bm_gp: "Gross profit",
      wb_bm_r: "5 reasons",
      wb_bm_tl: "Today's list priority",
      wb_bmk1: "Time",
      wb_bmk2: "Stock",
      wb_bmk3: "Market",
      wb_bmk4: "Goals and customer",
      wb_bmk5: "Win chance",
      wb_bm1: "Is someone waiting, or a hold about to end?",
      wb_bm2: "Does this lot have to move?",
      wb_bm3: "Are prices falling or rising?",
      wb_bm4: "Is it a focus product or a key customer?",
      wb_bm5: "Does this customer usually order?",
      wb_gx_h: "Where does gross profit come from?",
      wb_gx_p: "What the deal could bring in, minus what the goods cost you.",
      wb_gx_rev: "Potential revenue",
      wb_gx_revv: "€21,000",
      wb_gx_cost: "Cost of goods",
      wb_gx_costv: "€16,800",
      wb_gx_gpv: "€4,200",
      wb_gx_from: "The potential revenue comes from",
      wb_gx_a: "A request",
      wb_gx_as: "The quantity the customer asks for, at your price. Weber asks for 20 t at €1,050 per t.",
      wb_gx_b: "A customer who is due to order",
      wb_gx_bs: "Nobody has asked yet. The brain takes their usual order from your SAP history.",
      wb_gx_n: "Cost of goods is what the lot cost you, from SAP. Example figures.",
      wb_tx_h: "Today's list is the product",
      wb_tx_p: "The first screen every account executive opens in DemandMatch. Sorted by gross profit first, then the reasons move each task.",
      wb_tx_go: "See the product",
      wb_tx_today: "Today",
      wb_tx_rank: "Your customer to-do list, ranked by gross profit",
      wb_tx_inbox: "Inbox",
      wb_tx_stock: "Offer stock",
      wb_tx_r1a: "Request",
      wb_tx_r1b: "Request · waiting, lot near its date",
      wb_tx_r2a: "Follow-up",
      wb_tx_r2b: "Follow-up · waiting",
      wb_tx_r3: "Due to order",
      wb_tx_ns: "no score yet",
      wb_tx_s1: "score 6,907",
      wb_tx_s2: "score 5,750",
      wb_tx_s3: "score 4,900",
      wb_tx_g1: "€4,200",
      wb_tx_g2: "€5,000",
      wb_tx_g3: "€4,900",
      wb_q1: "Who is asking, and what do they usually buy?",
      wb_q2: "What do we have free, where, and by when?",
      wb_q3: "Which offer earns the most gross profit?",
      wb_q4: "Does it fit our goals, and what is the market doing?",
      wb_q5: "Who has to approve it?",
      wb_rules_h: "Your logic, not ours. Every company sets its own rules:",
      wb_r1: "Never below the price floor",
      wb_r2: "Key accounts first",
      wb_r3: "Push focus products",
      wb_r4: "Clear slow movers first",
      wb_r5: "Approval above €25,000",
      wb_r6: "+ your own rule",
      wb_sc_h: "Every task gets one score",
      wb_sc_f: "Gross profit × every reason that is true today",
      wb_sc1k: "Time",
      wb_sc1s: "Held stock about to be released, a customer waiting, an order overdue",
      wb_sc1w: "× 1.15 to 1.69",
      wb_sc2k: "Stock",
      wb_sc2s: "Lots near their date, old lots, overstock, stock unsold for 12 months",
      wb_sc2w: "× 1.15 to 1.30",
      wb_sc3k: "Market",
      wb_sc3s: "Falling prices: sell sooner. Rising: it can wait. Your signal first, then your costs, then public price indices, read every night",
      wb_sc3w: "× 0.90 to 1.20",
      wb_sc4k: "Goals and customer",
      wb_sc4s: "Focus products, strategic customers, contract customers",
      wb_sc4w: "× 1.10 to 1.25",
      wb_sc5k: "Win chance",
      wb_sc5s: "Learned from every offer won or lost: how often this customer orders what is offered",
      wb_sc5w: "× 0.70 to 1.30",
      wb_scn1a: "One list.",
      wb_scn1b: "Requests, follow-ups and customers due to order stand in the same ranking. A customer who is due counts with the gross profit of their usual order.",
      wb_scn2a: "It learns.",
      wb_scn2b: "Every night the engine records which offers became orders and works out each customer's win chance from it.",
      wb_scn3a: "Nothing is hidden.",
      wb_scn3b: "Every task shows its reasons and weights. Fixed rules do the maths, no AI guesses a number. All reasons together move a task by a factor of 3 at most. The weights are starting values, you set your own.",
      wb_uc_ey: "Use cases", wb_soon: "Coming soon", wb_v1t: "Margin protection", wb_v1s: "Every offer priced by your rules", wb_v1_label: "Watch the film: Margin protection", wb_v2t: "Stock turned into cash", wb_v2s: "Old and surplus stock finds the right buyers", wb_v2_label: "Watch the film: Stock turned into cash", wb_v3t: "More orders won", wb_v3s: "Faster replies, and an engine that learns what wins", wb_v3_label: "Watch the film: More orders won", wb_v4t: "Growth from existing customers", wb_v4s: "Win back, cross-sell, upsell. Coming soon", wb_v4_label: "Watch the film: Growth from existing customers", wb_v5t: "Steering that reaches the list", wb_v5s: "Your goals and the market shape every day", wb_v5_label: "Watch the film: Steering that reaches the list", wb_v6t: "Control", wb_v6s: "A person approves every offer", wb_v6_label: "Watch the film: Control", wb_v7t: "Replies drafted in minutes", wb_v7s: "Stock, price, freight and margin worked out", wb_v7_label: "Watch the film: Replies drafted in minutes", wb_v8t: "One ranked list", wb_v8s: "What to do first, and why", wb_v8_label: "Watch the film: One ranked list", wb_v9t: "Sales handed to you", wb_v9s: "Customers due, stock to offer, customers drifting", wb_v9_label: "Watch the film: Sales handed to you", wb_v10t: "Safe to trust", wb_v10s: "When it is unsure, it asks", wb_v10_label: "Watch the film: Safe to trust", wb_fm_t: "No margin given away", wb_fm_s: "Every offer priced by your rules", wb_fm_label: "Watch the film: No margin given away", wb_uc_h: "Where the match engine earns you margin", wb_uc_p: "Short vertical films. We use DemandMatch as salespeople and say out loud what we are thinking.", wb_f1t: "Request to quote", wb_f1s: "An email becomes a draft offer", wb_f2t: "Sell what is sitting", wb_f2s: "Stock finds its buyers", wb_f3t: "Scarce stock", wb_f3s: "Who gets the last pallets", wb_f4t: "No customer forgotten", wb_f4s: "The reorder nobody asked for yet", wb_f5t: "Orders and info", wb_f5s: "Datasheets, dates, status", wb_film1: "Film 1", wb_film2: "Film 2", wb_film3: "Film 3", wb_film4: "Film 4", wb_film5: "Film 5", wb_silo_ey: "Too much to know",
      wb_silo_h: "A good decision needs more than any person can know",
      wb_silo_p: "Each one has their own inbox and their own spreadsheet. Company goals and market news never reach the offer. DemandMatch puts it all into one brain.",
      wb_silo_a: "Today: siloed",
      wb_silo_b: "With DemandMatch: one brain",
      wb_s1: "Strategy deck, somewhere",
      wb_s2: "Market news nobody reads",
      wb_s3: "Company data in the ERP",
      wb_c1: "Company data",
      wb_c2: "Strategy",
      wb_c3: "Market info",
      wb_c4: "Customer data",
      wb_c5: "Product information",
      wb_silo_foot: "Every salesperson sells with the whole company's knowledge.",
      wb_ops_ey: "For the board",
      wb_ops_h: "Operationalize the board's numbers through the sales team",
      wb_ops_p: "The board sets the number. The engine does the thinking: it breaks the number down, matches every request with stock and writes each salesperson's list. Every approved offer counts back.",
      wb_b_k: "The board sets",
      wb_ops_ps: "The board sets the number. The engine turns it into each salesperson's list.",
      bp_1: 'The board sets the numbers.', bp_1s: '€12m revenue, 5% margin, 8,000 t volume · Example',
      bp_2: 'The brain thinks it through.', bp_2s: 'Every night it breaks the numbers down and matches every request with stock.',
      bp_3: "Anna's offers are ready.", bp_3s: '07:00, her part of the number as offers to send. Every yes counts back.', bp_chip: '6 offers ready',
      wb_ex: "Example",
      wb_b1: "Gross profit",
      wb_b1v: "€12m this year",
      wb_b2: "Margin",
      wb_b2v: "at least 18 %",
      wb_b3: "Cash",
      wb_b3v: "clear €2m of slow stock",
      wb_b4: "Focus",
      wb_b4v: "three product groups, ten key accounts",
      wb_e_s: "thinks it through, every night",
      wb_e1: "Breaks the board's number down per team, account and product",
      wb_e2: "Reads every request, every pallet, every open offer",
      wb_e3: "Matches demand with stock",
      wb_e4: "Ranks each match by what it adds to the number",
      wb_e5: "Weighs your goals and what the market is doing",
      wb_e6: "Writes each salesperson's list for the morning",
      wb_t_k: "Each salesperson, 07:00",
      wb_t_ready: "offers ready",
      wb_t_note: "Bar: how much of their part of the number is done",
      wb_back: "Every approved offer counts back to the board's number",
      wb_back_s: "so far, of €12m",
      td_ey: "Where we are today",
      td_h: "We are looking for one enterprise partner to build with",
      td_p: "A well-established company that wants to <b>shape the product with us</b>, not just buy it. We are talking with a few companies and hope to decide by early 2027.",
      td_w1: "Now",
      td_k1: "Live at a growth-stage company",
      td_s1: "11 account executives use it every day.",
      td_w2: "Now",
      td_k2: "In conversations",
      td_s2: "With a few well-established companies.",
      td_w3: "Early 2027",
      td_k3: "Choosing our partner",
      td_s3: "One company to build the product with.",
      td_q_aria: "Quotes from account executives", td_q_h: "What the account executives at our live customer say",
      td_t1: "Prioritising",
      td_q1: "Too many tasks, hard to prioritise. Now everything is ranked and sorted by type.",
      td_t2: "Less overhead",
      td_q2: "Done tasks just disappear. My head is free for the next customer.",
      td_t3: "Buying rhythm",
      td_q3: "The tool tells me when to call. I know how.",
      td_t4: "Data sheets",
      td_q4: "The right data sheet is already attached. Dozens of times a day.",
      td_who: "Account Executive",
      td_where: "growth-stage company",
      wb_easy_ey: "Setup",
      wb_easy_h: "Easy to set up",
      wb_easy_p: "No new system for your team to learn and nothing to install on their computers.",
      wb_st1_k: "Read-only access",
      wb_st1: "Email, CRM and ERP. We only read.",
      wb_st2_k: "Your rules",
      wb_st2: "One session with sales management.",
      wb_st3_k: "First list",
      wb_st3: "Your team opens its first list in a few weeks.",
      wb_easy_btn: "See how setup works",
      wb_cu_ey: "Made for your company",
      wb_cu_h: "We customize two things",
      wb_cu_p: "The engine thinks the way your company thinks. The product looks the way your company looks.",
      wb_cu1_k: "1 · The brain",
      wb_cu1_s: "your company's logic",
      wb_cu1_p: "Your pricing rules, your priorities, your approvals. We write them into the engine together, and you can change them any day.",
      wb_p1: "Price floor per product group",
      wb_p1v: "18 %",
      wb_p2: "Volume discount above",
      wb_p2v: "500 pieces",
      wb_p3: "Key accounts get stock first",
      wb_p3v: "On",
      wb_p4: "Manager approves offers above",
      wb_p4v: "€25,000",
      wb_cu2_k: "2 · The look",
      wb_cu2_s: "your brand, your aesthetic",
      wb_cu2_p: "Your colours, your logo, your style. Your team opens something that feels like your company's own tool. Try it:",
      wb_th1: "DemandMatch",
      wb_th2: "Navy and orange",
      wb_th3: "Forest green",
      wb_th4: "Graphite and red",
      wb_pv_today: "Today",
      wb_pv1: "Price request · ball bearings",
      wb_pv2: "Reorder due · steel pipe",
      wb_pv3: "Slow mover · hydraulic oil",
      wb_pv_ok: "Approve",
      wb_pv_open: "Open",
      title: 'DemandMatch · Enable exponential sales and margin growth',
      skip: 'Skip to content', nav_value: 'Value', nav_faq: 'FAQ', nav_roi: "Your value", nav_product: 'Product', nav_why: 'Why', nav_cases: 'Use cases', uc_home_h: 'Use cases. <span class="mute">Every step of inside sales, in one product.</span>', nav_how: 'How it works', nav_pilot: 'Pilot',
      nav_aria: 'Sections', cta: 'Book a fit check', cta_roi: 'Calculate your ROI', cta_try: 'See the product', mail_subject: 'DemandMatch: fit check',
      fc_h: 'Book a fit check', fc_lead: 'Free, 30 minutes. Leave your name, company and email, and we get back to you.',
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
      h1: 'Automatically match inventory with demand.', h1_mark: 'match',
      lead: 'Every request, every pallet, every open offer. Ranked each morning by the gross profit at stake.',
      em_alt: 'On the left, your customers\' requests keep coming in: prices, datasheets, delivery dates, reorders. On the right is what you already have: stock in the ERP, datasheets, price lists, customer history in the CRM. In the middle, DemandMatch\'s matching engine takes the answer to each request from the right sources and puts the next step in front of you: send the quote, send the datasheet, confirm the date, follow up. The other way round, it finds the customers who buy exactly the overstock and the inbound goods, and shows purchasing what will soon run out.',
      vn_dem_s: 'Changes every week', vn_sup_s: 'Thousands of items, each with its own spec', vn_btn: 'Match', vn_btn_a: 'Match: play the match again', vn_click: 'Click here', vn_cust: 'Customer', vn_left: 'Left out', vn_sum_k: '3 matches · 2 left out', vn_sum: '3 drafts wait for a person', vn_alt: 'Two circles, demand and inventory. In the overlap three customers meet three matching boxes, two customers are left out. Three drafts wait for a person.',
      em_dem_k: 'Demand', em_dem_s: 'Requests from your customers', em_sup_k: 'Inventory', em_sup_s: 'What you already have', em_core_k: 'Matching engine', em_out_k: 'Handled today',
      em_src: [['erp', 'ERP', 'Stock and lead times'], ['pdf', 'Datasheets', 'Technical documents'], ['price', 'Price lists', 'Prices and terms'], ['crm', 'CRM', 'Customers and history']],
      em_cases: [['Price request', 'Valves DN50', ['erp', 'price'], 'Send quote to customer', '200 pcs · in stock · margin 24 %'], ['Datasheet', 'Ball bearing 6205', ['pdf'], 'Send datasheet to customer', 'Datasheet_6205.pdf'], ['Availability', 'Electric motor 4 kW', ['erp'], 'Confirm delivery date', '120 in stock · delivery week 3'], ['Reorder', 'Hydraulic oil HLP 46', ['crm', 'erp'], 'Deal closed', 'same as last time · 40 drums'], ['Price request', 'Stainless pipe 1.4301', ['erp', 'price'], 'Send quote to customer', '600 m · inbound week 2 · margin 19 %'], ['Datasheet', 'Gear pump GP-40', ['pdf'], 'Send datasheet to customer', 'Datasheet_GP-40.pdf'], ['Availability', 'Gearbox G-90', ['erp'], 'Confirm delivery date', '8 in stock · delivery tomorrow']],
      em_follow: ['Follow-up', 'Quote Q-4690', ['crm'], 'Follow up with customer', 'no answer for 9 days'],
      em_mode_l: 'Direction of the engine', em_mode_d: 'Request finds stock', em_mode_s: 'Stock finds customers', em_dem_s2: 'Customers who buy exactly that',
      em_stock: [['Overstock', 'Stainless pipe 1.4301', ['crm', 'price'], 'Send offers to 5 customers', '2,400 m over target · price per customer', [['Kessler Plant Engineering', 'buys the grade'], ['Brandt Conveyors', 'asked for it'], ['Lindner Pumps', 'orders every 6 weeks'], ['Weber Process Systems', 'bought 1,800 m in spring'], ['Roth Food Technology', 'project in March']]], ['Inbound', 'Electric motor 4 kW', ['crm', 'erp'], 'Offer it before it arrives', '300 pcs arrive week 3 · not sold yet', [['Otto Drives', 'orders every quarter'], ['Hagen Machinery', 'asked for it'], ['Kessler Plant Engineering', 'needs spare motors'], ['Lindner Pumps', 'builds it into pumps']]], ['Purchasing', 'Hydraulic oil HLP 46', ['crm', 'erp'], 'Reorder 60 drums now', 'lasts 9 more days · 4 customers order monthly', []], ['Understock', 'Ball bearing 6205', ['crm', 'price'], 'Serve contracts first', '120 pcs for 400 pcs of demand', [['Otto Drives', 'framework contract'], ['Kessler Plant Engineering', 'key customer']]], ['Overstock', 'Gear pump GP-40', ['crm', 'price'], 'Send offers to 4 customers', '38 pcs · sitting for 9 months', [['Lindner Pumps', 'bought it in 2025'], ['Hagen Machinery', 'buys the series'], ['Brandt Conveyors', 'needs spare parts'], ['Weber Process Systems', 'has the older model']]], ['Purchasing', 'Valves DN50', ['crm', 'price'], 'Use the volume discount', '3 customers need 600 pcs · 8 % off from 500', []]],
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
      why_eyebrow: 'The problem', st_more: "What happens", bd_ex_s: "An example: polymer prices fall", bd_note: "Note", team_h: 'Who you work with.',
      gp_in: ["Inbox", "requests waiting", "answered"], gp_wh: ["Warehouse", "stock waiting", "moving"], gp_lost: "Sales lost", gp_req: [["Hanse Closures", "needs 24 t PP", "unanswered 3 days", "offer ready"], ["Medplast", "needs 6 t PA66 GF30", "unanswered 26 hours", "offer ready"], ["Weser Getränketechnik", "needs 18 t HDPE", "unanswered 5 days", "offer ready"]], gp_stock: [["18 t HDPE", "Hamburg, bay 14", "210 days in stock", "matched to Weser"], ["24 t PP 7032E3", "Rotterdam", "48 days in stock", "matched to Hanse"], ["6 t PA66 GF30", "Hamburg, bay 3", "95 days in stock", "matched to Medplast"]], gp_alt: "Example: three requests wait in the inbox and three lots wait in the warehouse. DemandMatch matches each request to the stock that fits.",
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
      ge_q: [['Works council', 'Who sees what I do?'], ['Data protection officer', 'Where does the data live?'], ['Head of IT', 'Does the tool write to our ERP?'],
        ['Head of sales', 'Which emails do you read?'], ['Management', 'All countries at once?'], ['Finance', 'Does it fit our budget?']],
      ge_chip: 'Our answer', ge_score: 'Cleared: {n} of 6', ge_all: 'All in the plan.',
      st_h: "Every step ends with your decision.", st_step: 'Step', st_ph: ['Getting started', 'Running'], st_cols: ['Step', 'What happens', 'Duration', 'Price'],
      st_rows: [["Fit check","A call about your key facts: industry, revenue, ERP and sales team. Then a proposal with the scope.","1 to 2 weeks","Free","no obligation"],["Value assessment","From a read-only data extract we calculate, in money, what is lost today. Result: the baseline and the business case.","3 weeks","No charge","our investment: three weeks of our time"],["Pilot","One product family, one team, one country. Success criteria in writing upfront, then you decide.","30 days","Fixed offer","by scope, agreed before the start"],["Implementation","Full connection to ERP, CRM and inbox in the first country, every product family, training for your team.","2 to 3 months","In your offer","one-time"],["License","Running, support and updates. At every renewal we measure the value again.","yearly","Follows the value","set on measured numbers, fixed for a year"],["Expansion","Each further country or company with its own ERP.","per country","Same method","one country at a time"]],
      faq_eyebrow: 'Questions and answers', faq_h: 'What you should know<br><span class="mute">about DemandMatch.</span>', faq_all: 'Show all questions',
      faq: [["What is DemandMatch?", "DemandMatch is software for wholesalers, traders and distributors. It matches what you have in stock and inbound with what your customers need, automatically. For every request from email, phone or CRM it finds the right product, warehouse and price and prepares the offer. The other way round, it finds the customers who buy what sits in overstock, ages in the warehouse or arrives inbound. Every morning each account executive gets one list, ranked by the gross profit at stake. Your team reviews and approves."], ["Who is DemandMatch for?", "For wholesalers, trading houses and distributors with more than €1bn in annual revenue that sell from stock to many business customers: chemicals and plastics, metals, electronic components, industrial and technical supplies, building materials, food ingredients and similar goods. It fits best where thousands of products and several warehouses meet a large sales team and many requests a day. It is built for heads of sales, account executives and inside sales, and for the CFO who wants to see it in margin and stock."], ["Why does a company of that size need it?", "Because at that size nobody sees everything. The ERP knows the stock, the CRM knows the customers, the inbox holds the requests, and your account executives connect the three by hand. Requests wait, offers go out below the price your rules allow, customers who are due to reorder are not called, and stock ages until it is written off. Each gap is small. Across a billion in revenue they add up to millions a year. DemandMatch connects the three and puts the most valuable next step at the top of each person's list."], ["What does DemandMatch bring to a sales team?", "More sales, because no request is left waiting and customers who are due to reorder get a call in time. Better margin, because every offer accounts for your pricing rules, freight and storage, and stock gets sold before it ages instead of written off. Less cash tied up in stock. And less manual work: reading, matching and writing the offer run automatically, so your team spends its time with customers."], ["What value can a distributor with €1.2bn revenue expect?", "At €1.2bn revenue, 12% gross margin and stock at 12% of revenue we calculate €2.4m (conservative) to €6.9m (upside) a year: from better margin, more orders, avoided write-downs, lower storage cost and freight. On top comes €5m to €15m of cash released from stock, once. The conservative case assumes little: after a price round, prices are updated two days earlier, at an average order of €10,000 about 1.5 orders per person in sales per year are added, and 3.5% of stock finds a buyer earlier. A 20% overlap haircut is already taken off. Freed sales time is shown separately. The calculator on this page lets you adjust every assumption for your own business."], ["How much does DemandMatch cost?", "The fit check and the value assessment cost you nothing. The three weeks of the value assessment are our investment; from you we need only a read-only data extract. The 30-day pilot gets a fixed offer that depends on its scope. The license is set after we have measured the value on your data, so you decide on numbers, not on a price list."], ["How is the price set?", "On the value we measure together, not from a price list. Wholesalers and distributors differ too much in size, systems and scope for one price to be fair to all. In the value assessment both sides write down how things run today and how we calculate, on your data. The license is then set on that measured value, so it is always a small part of it, and it is fixed for a year. At every renewal we measure again."], ["How does DemandMatch decide what comes first?", "By the gross profit at stake. Each task is then weighted by what makes it urgent: a customer waiting, a held offer about to lapse, stock that ages or is overstocked, a market price that moves, a product line your management wants to grow, a strategic customer. Every line says why it is where it is. The AI reads requests and writes text; it never sets a quantity, a price or a date. Those come from your data and your rules."], ["Which systems does DemandMatch work with?", "DemandMatch reads from the systems you already run: SAP directly, or a data warehouse such as Snowflake; Microsoft 365 for the shared sales inbox; your CRM through a read-only export. Other ERPs and CRMs connect the same way, through an extract or your data warehouse. Nothing is replaced and there is no migration."], ["Does DemandMatch send offers to customers by itself?", "No. DemandMatch prepares, a person decides. No offer and no email goes out before your sales team has seen and approved it. When DemandMatch is unsure about a request, it does not guess: the request is marked for a look, with the reason in words."], ["What happens to our data?", "No system change, no big project. DemandMatch reads from ERP, CRM and inbox. The only thing it puts back is drafts in your inbox, which your team sends itself. Anything more, such as entering an approved quotation in SAP, is switched on only if you want it. Your data stays where it is. We set up the connection and access rights together with your IT. Before the pilot you get a data processing agreement under Art. 28 GDPR and an information pack for your works council."], ["Does DemandMatch rate individual salespeople?", "No. There is no ranking of people, no handling times per person and no quotas per person. Reports show teams, not individuals. DemandMatch is there to help your people sell, not to watch them."], ["How do we get started?", "With a free fit check: you send us your name, company and email, and we check whether it fits before anyone spends time. Then a value assessment on one division's data and a 30-day pilot on your real data, for one product line and one team, with success criteria agreed in writing upfront. Week 1: connect read-only. Week 2: match your real requests against your real stock, with your rules on margin and customers. Weeks 3 and 4: your team works with it, and together we measure what it brings."], ["Who is behind DemandMatch?", "DemandMatch was founded in Berlin by Bing Cai (CEO, Staff Forward Deployed Engineer) and Richard von Waldow (GTM, Enterprise Partnerships). Contact: hello@demandmatch.io."]],
      meta_desc: 'Enable exponential sales and margin growth: DemandMatch matches your inventory with your customers\' demand, automatically. Software for wholesalers, traders and distributors with €1bn+ in revenue.',
      // the preview when the home page is shared (WhatsApp, LinkedIn, iMessage): English on both language versions
      og_title: 'Automatically match inventory with demand.', og_desc: 'Every request, every pallet, every open offer. Ranked each morning by the gross profit at stake.',
      bd_h: "The board sets the number.<br><span class=\"mute\">Every offer follows it.</span>", bd_p: "DemandMatch operationalizes the target: every morning each person in sales knows who to call, what to offer and at what price.", bd_pts: [["Operationalized", "The target is in every suggestion, not in a slide deck."], ["The whole team", "Everyone in sales works towards the same number on the same day."], ["Like a CFO", "Account executives act as finance would, without the finance background."]], bd_ex: "Polymer prices fall. Revenue falls with them, but at the same euros per tonne gross profit holds. Steering by revenue would send the team the wrong way. Nobody can rework that for every customer by hand; the engine does it.", bd_t: ["Gross profit", "Gross profit per person", "Cash tied up in stock"], bd_stage: ["Board target · once a year", "DemandMatch", "07:00", "Done today"], bd_engine: "Matching engine", bd_engine_s: "stock · demand · prices · margin", bd_people: [["Lena", "Inside sales"], ["Jonas", "Account executive"], ["Aylin", "Field sales"], ["Marc", "Inside sales"]], bd_cases: [{"goal": "€180m → €200m", "now": "€183.4m so far", "end": "€200m", "pct": 17, "acts": [["Call Hanse Closures: 24 t PP at €1,480/t", "+€3,500"], ["Offer Medplast 6 t PA66 from Hamburg stock", "+€3,100"], ["Raise the tier price at Nordpack by €25/t", "+€1,900"], ["Move 18 t HDPE overstock to Weser", "+€1,400"]], "done": "+€9,900 gross profit", "done_s": "4 of 4 approved by a person and sent"}, {"goal": "€450,000 → €500,000", "now": "€458,500 so far", "end": "€500,000", "pct": 17, "acts": [["Approve three prepared offers before 09:00", "+€4,800"], ["Call Hanse Closures: 24 t PP at €1,480/t", "+€3,500"], ["Send Nordpack the prepared price list instead of a visit", "+€1,900"], ["Answer six document requests with one approval", "2 h saved"]], "done": "+€10,200 gross profit", "done_s": "with the same team, 5 hours of searching saved"}, {"goal": "€150m → €130m", "now": "€146.2m today", "end": "€130m", "pct": 19, "acts": [["Offer Hanse Closures 12 t PP from aged stock first", "−€17,800"], ["Place the inbound PA66 with Medplast before it lands", "−€20,400"], ["Clear 9 t ABS, 240 days in stock, at Nordpack", "−€13,300"], ["Move 18 t HDPE overstock to Weser", "−€22,500"]], "done": "€74,000 less tied up in stock", "done_s": "4 of 4 approved by a person and sent"}], bd_back: "Counted back against the target", bd_sample: "Sample data",
      // the value calculator's levers (roi-model.js, roi.js): names, explanations, formulas in words, owners, pilot metrics
      roi_tags: {"hard":"Hard","cash":"Cash","soft":"Soft"},
      roi_grp: {"A":"Margin per tonne","B":"More orders","C":"Inventory","D":"Cost"},
      roi_own: {"fin":"Finance","sales":"Head of sales","ctrl":"Controlling","pricing":"Pricing","pm":"Product management","log":"Logistics","hr":"HR and head of sales","mgmt":"Management","fixed":"Fixed value, adjustable"},
      roi_lv: {"a1":{"n":"Price rounds applied faster","k":"{v} earlier","x":"When a producer raises prices, open offers still carry the old cost. Every day of delay is margin that never comes back.","f":"Tonnes per working day × share in open offers × days gained × increase per tonne × price increases per year","m":"Days from the producer's price notice to repriced offers, before and during the pilot"},"a2":{"n":"Selling ahead of price cuts","k":"{v} of stock","x":"When a producer cuts prices, stock bought at the old price loses value. DemandMatch matches that stock to demand earlier, before the cut takes effect.","f":"Tonnes in stock × share sold before the cut × price drop per tonne × price cuts per year","m":"Tonnes of exposed stock sold in the window before an announced price cut"},"a3":{"n":"Price floors kept","k":"{v} below the floor","x":"Some offers go out below the internal floor. DemandMatch builds your pricing rules into every draft offer.","f":"Tonnes per year × share quoted below the floor × average gap per tonne × share recovered","m":"Share of offers below the floor, before and during the pilot"},"a4":{"n":"Grade mix","k":"{v} of orders","x":"For some requests an equivalent grade with a better margin is available: from an exclusive principal, or from stock on hand in place of a back-to-back purchase.","f":"Orders per year × share switched to another grade × margin difference per order","m":"Accepted higher-margin alternatives per month"},"b1":{"n":"Faster answers to requests","k":"{v} answered too late","x":"In polymers the first credible quote often wins. Some requests are lost today only because the answer came too late.","f":"Offers per year × share lost to a slow answer × share of those recovered × win rate × gross profit per order","m":"Median time from request to offer, and the win rate on fast and on slow answers"},"b2":{"n":"Offer follow-ups","k":"{v} never followed up","x":"Some offers are never chased because the team is busy. DemandMatch flags every open offer for follow-up.","f":"Offers per year × share never followed up × win rate lift in points × gross profit per order","m":"Share of offers with a follow-up, and the win rate on followed-up offers"},"b3":{"n":"Dormant customers won back","k":"{v} reactivated","x":"When stock arrives that matches what a lapsed customer used to buy, someone calls them.","f":"Active accounts × dormant share × reactivation rate × gross profit per reactivated account per year","m":"Dormant accounts contacted and reactivated"},"b4":{"n":"Cross-sell to existing customers","k":"{v} convert","x":"Accounts that buy one grade but not the matching compound or additive.","f":"Active accounts × eligible share × conversion × gross profit per new product line per year","m":"Cross-sell offers sent and won"},"b5":{"n":"Customers kept","k":"{v} kept","x":"Customers who stay because answers come faster and nothing gets lost.","f":"Active accounts × share at risk per year × share kept × gross profit per account per year","m":"Not measurable in 30 days. That is why this lever is off by default."},"c1":{"n":"Avoided write-downs","k":"{v} cleared earlier","x":"Aged stock is written down to the lower of cost or market. Under German GAAP (HGB) this usually runs through material cost, so it hits gross profit directly. With the defaults, 3% of stock value is written down each year (15% aged × 20%). Check this against your own write-downs.","f":"Stock value × share older than 180 days × yearly write-down on aged stock × share cleared earlier","m":"Tonnes of aged stock matched and sold during the pilot"},"c2":{"n":"Lower storage cost","k":"{v} sold earlier","x":"Stock that finds a buyer earlier no longer costs storage. Only warehouse, handling and insurance count here, and only what you stop paying: in your own warehouse the cost is fixed and nothing is saved. The cost of capital is shown separately as interest saved.","f":"Stock value × share sold earlier × storage cost per year","m":"Tonnes of stock sold earlier and the days that stock was stored"},"c3":{"n":"Interest saved on freed cash","k":"{v} interest","x":"Cash freed from stock no longer needs financing. This sits below EBIT, in the financial result. It recurs every year as long as the stock stays lower.","f":"Cash released from stock × financing rate","m":"Stock value at the start and at the end of the pilot"},"d1":{"n":"Freight consolidation","k":"{v} less freight","x":"Matching from the nearest warehouse and filling trucks better.","f":"Orders per year × freight per order × saving","m":"Freight cost per tonne on matched orders"},"d2":{"n":"Avoided hires","k":"{v} hires","x":"Freed hours are a hard saving only if they replace hires already in the plan. That is why this stands at zero by default.","f":"Planned hires avoided × fully loaded cost per person","m":"Positions in the hiring plan that no longer need to be filled"}},
      roi_i: {"rev":"Annual revenue","gm":"Gross margin","stock":"Stock, as % of revenue","people":"People in sales and inside sales","order":"Average order value","price":"Average selling price per tonne","acc":"Active customer accounts","inq":"Orders that start as a request or an offer","win":"Offer win rate","wd":"Working days per year","scope":"Scope: share of the business run through DemandMatch","a1open":"Share of daily volume in open offers","a1days":"Days prices are updated earlier","a1inc":"Increase per tonne","a1n":"Price increases per year","a2share":"Share sold before the cut","a2drop":"Price drop per tonne","a2n":"Price cuts per year","a3below":"Volume quoted below the floor","a3gap":"Average gap to the floor","a3rec":"Share recovered","a4share":"Orders switched to another grade","a4diff":"Margin difference per order","b1lost":"Offers lost to a slow answer","b1rec":"Share of those recovered","b2none":"Offers never followed up","b2lift":"Win rate lift","b3dorm":"Dormant accounts","b3react":"Reactivation rate","b3gp":"Gross profit per reactivated account per year","b4elig":"Accounts eligible for another product line","b4conv":"Conversion","b4gp":"Gross profit per new product line per year","b5risk":"Accounts at risk per year","b5kept":"Share kept","b5gp":"Gross profit per account per year","haircut":"Overlap haircut","c1aged":"Stock older than 180 days","c1rate":"Yearly write-down on aged stock","c1clear":"Share cleared earlier","freed":"Stock that finds a buyer earlier","store":"Variable storage cost per year (paid per pallet or tonne)","fin":"Financing rate","d1cost":"Freight per order","d1save":"Saving","d2hires":"Planned hires avoided","pcost":"Fully loaded cost per person per year","time":"Time freed per person in sales"},
      roi_dv: [["T","Tonnes per year","Revenue ÷ selling price per tonne"],["N","Orders per year","Revenue ÷ order value"],["GPO","Gross profit per order","Order value × gross margin"],["S","Stock value","Revenue × stock %"],["ST","Tonnes in stock","Stock value ÷ cost price per tonne"],["O","Offers per year","Orders × share with an offer ÷ win rate"]],
      roi_un: {"t":"t","tday":"t a day","day":["day","days"],"pts":"points","x":"a year","orders":"orders","offers":"offers","acc":"accounts","fte":"full-time people","k":"k"},
      roi_u: {"fold_open":"Open all","ledger":"All 14 levers in detail","fold_close":"Close all","lead":"Where the value comes from: 14 levers in four groups. Someone on your team knows every number.","more":"More details","less":"Fewer details","derived":"Derived","derived_s":"These follow from your profile. Every lever is calculated with them.","whole":"Whole company","pilot":"Pilot unit","scope_l":"Scope","value_scope":"Value in pilot scope","def":"Default: {v}","changed":"changed","reset":"Reset","reset_all":"Reset all","kept":"Your own values are kept.","calc":"Calculation","formula":"Formula","owner":"Who knows this number","metric":"Measured in the pilot","count":"Count {n}","on":"counted","off":"off","hair_s":"{p} off Margin per tonne and More orders","hair_tip":"Faster answers and follow-ups apply to different offers (new requests and offers already sent), and price floors apply outside price rounds. Some overlap is still likely. We take it off before you ask.","hard":"Value per year, hard levers only","high":"That is {x} of gross profit, more than we would expect to measure. Check the assumptions you moved.","implied":"That is roughly +{r} revenue and +{p} percentage points of margin.","implied2":"That means {o} extra orders per person in sales per year and {m} more margin on an average order.","beside":"Beside it, never added","liq":"Cash released from stock, once","int":"Interest saved per year","cap_hires":"Avoided hires are taken off, so nothing counts twice.","scope_line":"Scope: {x} of the business","check":"For the value assessment","check_h":"Checklist for the value assessment","check_s":"Every assumption with its current value, the person who knows the number, and what we measure in the pilot.","c_cols":["Assumption","Value","Default","Who knows this number"],"c_metric":"Measured in the pilot","p_h":"Value case","p_company":"Company profile","p_totals":"Result","p_levers":"The levers","p_cols":["Lever","Value per year","Type","Who knows this number","Measured in the pilot"],"p_changed":"Assumptions that differ from the default","p_none":"None. Every assumption is at its default.","p_was":"default {v}","p_method":"How we calculate","p_wait":"Value per month at full run rate","p_own":"With your numbers","p_cases":["Counted conservatively","Upside case"],"foot":"Illustrative calculation. All values are assumptions until measured with your data in the value assessment."},
      roi_eyebrow: "Value calculator", roi_film: "How to use the calculator", roi_steps_s: "The 9 steps in writing", roi_film_len: "0:50", roi_film_steps: ["Enter three figures about your company. The rest of the profile is under “More details”.","Read your value per year, counted conservatively.","Cash from stock comes once. It is never added in.","Open a lever. It names who on your team knows the number.","Switch to Upside to see what is possible.","“Where the value comes from” shows the levers and the haircut.","Or adjust every assumption yourself.","Send the link or print the PDF.","In the value assessment we measure these numbers on your own data."], roi_h: "What it is worth per year.<br><span class=\"mute\">14 drivers move your revenue, margin and stock.</span>",
      roi_sub: "Revenue, margin and stock are the result. What moves them are 14 drivers: answering faster, following up every offer, selling stock before it is written down, and more. Each driver has one slider, ranked by value, with its default and the person on your team who knows the number. No email address asked for.", roi_presets: ["Conservative","Upside"],
      roi_presets_label: "Assumptions", roi_g1: "Your company", 
      
      
      
      
      roi_time_v: "{n} minutes a day", roi_time_h: "{p} of an 8-hour day, shown separately", roi_people_u: "people", roi_memo: "Value case",
      roi_memo_rev: "{r} revenue", roi_memo_scope: "{x} in scope",
      roi_verdict: ["Counted conservatively, <b>{v}</b> a year. At full run rate that is about <b>{w}</b> a month.","In the upside case, <b>{v}</b> a year. At full run rate that is about <b>{w}</b> a month.","With your numbers, <b>{v}</b> a year. At full run rate that is about <b>{w}</b> a month."],
      roi_value: "Value per year", roi_value_s: "conservative {a} · upside {b}", roi_cash: "Cash released from stock", roi_cash_s: "once, not added to the yearly value", roi_levers: "Where the value comes from",
      roi_dir: ["Demand finds stock","Stock finds demand"], roi_cap: "Freed capacity", roi_cap_s: "≈ {f} full-time people, worth {v} a year",
      roi_cap_in: "Count 25% of it", roi_cap_on: "{v} of it is in the value per year", roi_years: ["Year 1","Year 2","Year 3"], roi_t_val: "Value", roi_t_cum: "Cumulative",
      roi_out: "Year one counts half, because the ramp-up takes time. Write-downs are included. Retention is included but off by default, because it cannot be measured in 30 days.", roi_link: "Copy link with my numbers", roi_copied: "Link copied",
      roi_print: "Print as PDF", roi_free: "No email needed. The link carries only your numbers.", roi_mini: ["Value per year","Cash released"],
      roi_note: "An estimate, not a promise. In the value assessment we measure exactly these levers on your own data. Only then do we talk about price.", 
      roi_how: "How we calculate",
      roi_formulas: ["Derived from your profile: tonnes = revenue ÷ selling price per tonne. Orders = revenue ÷ order value. Gross profit per order = order value × gross margin. Stock value = revenue × stock %. Tonnes in stock = stock value ÷ (selling price × (1 − gross margin)). Offers = orders × share with an offer ÷ win rate.","People in sales and active accounts start in proportion to your revenue (400 people and 6,000 accounts at €1.2bn) until you set them.","A Margin per tonne. Price rounds = tonnes per working day × share in open offers × days gained × increase per tonne × price increases per year.","Selling ahead of price cuts = tonnes in stock × share sold before the cut × price drop per tonne × price cuts per year.","Price floors = tonnes × share quoted below the floor × gap per tonne × share recovered.","Grade mix = orders × share switched to another grade × margin difference per order.","B More orders. Faster answers = offers × share lost to a slow answer × share of those recovered × win rate × gross profit per order.","Follow-ups = offers × share never followed up × win rate lift in points × gross profit per order.","Dormant customers = active accounts × dormant share × reactivation rate × gross profit per account.","Cross-sell = active accounts × eligible share × conversion × gross profit per new product line.","Customers kept = active accounts × share at risk × share kept × gross profit per account. Off by default.","Overlap haircut = 20% off the sum of A and B. It is its own line and can be adjusted.","C Inventory. Avoided write-downs = stock value × share older than 180 days × yearly write-down × share cleared earlier.","Lower storage cost = stock value × share sold earlier × storage cost per year (warehouse, handling and insurance only).","Cash released = stock value × share sold earlier. It comes once. Interest saved = cash released × financing rate. Both stand beside the yearly value, never inside it.","D Cost. Freight consolidation = orders × freight per order × saving. Avoided hires = planned hires avoided × fully loaded cost per person, zero by default.","Value per year = (A + B) less the haircut + avoided write-downs + storage cost + freight + avoided hires. Only hard levers count.","The value per year is the effect on operating profit before the cost of DemandMatch. Margin per tonne, more orders and avoided write-downs raise gross profit; storage, freight and avoided hires lower cost. Extra orders count at their gross profit; the cost of serving them is not deducted.","Hard, Cash and Soft are never mixed. Cash released and interest saved stand beside the value. Freed capacity = people × time freed × cost per person, less avoided hires. If you count it, 25% of it goes into the value.","Scope: if you calculate a pilot unit only, revenue, accounts and people shrink by that share. Every lever is then shown in pilot scope.","Year 1 brings 50% of the value (ramp-up), years 2 and 3 bring 100% each. Value per month at full run rate = value per year ÷ 12; in year 1 a month is worth half of that.","As a cross-check: extra revenue % = gross profit from B after the haircut ÷ gross margin ÷ revenue. Margin uplift in points = A after the haircut ÷ revenue.","Write-downs are included. Retention is included but off by default, because it cannot be measured in 30 days."],
      roi_static: "Example for a distributor with €1.2bn revenue, 12% gross margin, stock at 12% of revenue, 400 people in sales, 6,000 active accounts, an average order of €10,000 and a selling price of €1,800 per tonne. Conservative: €2.4m a year, from hard levers only. Margin per tonne €786k, more orders €924k, less a 20% overlap haircut (€342k), plus inventory €684k and freight €300k. That is roughly 0.5% more revenue and 0.05 percentage points of margin, or 1.5 extra orders per person in sales per year. Upside: €6.9m a year (roughly 1.2% more revenue and 0.25 points of margin). Beside it, never added: €5.0m to €15.1m of cash released from stock, once, €227k to €680k of interest saved per year, and 40 to 80 full-time people of freed sales time.", 
      team: 'Team', role_r: 'GTM, Enterprise Partnerships', role_b: 'CEO, Staff Forward Deployed Engineer',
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
      s_lead: "DemandMatch reads every customer request, checks stock and price in your systems and drafts the reply. Your team reviews and sends.",
      s_tag: "SOFTWARE FOR SALES TEAMS IN B2B DISTRIBUTION",
      s_cta_video: "Watch the video, 1 minute",
      s_nav_video: "Video",
      s_nav_product: "Product",
      s_nav_before: "What it is",
      s_nav_value: "What changes",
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
      p_h1: "See the product at work.",
      try_ask_h: "Book a fit check",
      try_film_label: "Film: DemandMatch with sample data",
      try_ask_s: "We send you your own link to the full product, with sample data.",
      try_ask_name: "Name",
      try_ask_co: "Company",
      try_ask_mail: "Work email",
      try_ask_go: "Book a fit check",
      try_ask_need: "Please give your name, company and a valid email.",
      try_ask_sent: "Your email app opens with the request. Send it, and we get back to you with a time.",
      try_ask_subject: "DemandMatch: fit check",
      try_ask_body: "I would like to book a fit check.",
      s_try_note: "A short tour with sample data.",
      p_end_h: "With your own data <span class=\"mute\">it looks even better.</span>",
      p_end_p: "In the fit check we connect a slice of your requests and your stock. You see your own list for today.",
      s_value_h: "What changes for your team.<br><span class=\"mute\">For the head of sales and everyone on the team.</span>",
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
      s_vid_h: "Explained by the founders.",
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
      s_d2_ui: ["Price from your scale", "Freight to Lüdenscheid", "Margin within the price band", "Salutation: formal"],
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
      s_auto: ["Reading requests from email, attachments and the CRM", "Recognising the customer, delivery address and grade", "Checking stock and inbound, holding the material", "Price from price band, scale or framework contract, with freight", "Writing the reply, in German or English, with the right salutation", "Checking every number against the offer", "Reminding you to follow up"],
      s_you_h: "Stays with you",
      s_you: ["The relationship with the customer", "The approval: nothing goes out without you", "Clicking send, in your own Outlook", "Negotiation, complaints, the phone call", "Winning new accounts"],
      s_trust_h: "No wrong price.<br><span class=\"mute\">Not to your best customer.</span>",
      uc4: [['Inbound', [['Request → offer', 'Every customer request from Outlook is read. The offer is ready with stock, price and margin, and you approve it.', [['inbox', 'Request'], ['pq-create', 'Offer']]], ['Orders & info', 'The purchase order becomes the order, confirmed with prices and dates. Datasheets, certificates and delivery dates go out with the answer.', [['pq-order', 'Order'], ['service', 'Info']]]]], ['Outbound', [['Sell your stock', 'Overstock finds the customers who need it. Scarce stock goes to the orders with the best margin.', [['outbound', 'Demand match'], ['push', 'Push products'], ['scarce', 'Scarce stock']]], ['No customer forgotten', 'Open offers get a follow-up. Quiet regular customers hear from you before they buy elsewhere.', [['pq-out', 'Follow-up'], ['checkin', 'Check-ins']]]]]],
      s_uc_k: "In the product",
      s_nav_cases: "Use cases",
      s_uc_img: "en",
      s_uc_h: "Every step of inside sales. <span class=\"mute\">In one product.</span>",
      s_uc_lead: "Inbound answers what customers ask for. Outbound finds who should buy next. Every card is a screen of the real product, with sample data.",
      s_uc_open: "Open in the product",
      s_uc_prev: "Previous use case",
      s_uc_next: "Next use case",
      s_uc_alt: "Screen from DemandMatch: ",
      s_uc: [["Inbound", [["inbox", "Inbox", "Product requests, document requests and delivery questions from Outlook in one list, each one read and ranked by the gross profit at stake."], ["pq-create", "Offers", "Drafted from stock and inbound. The numbers come from your rules, never from the AI, and Approve stays locked while one is off."], ["pq-out", "Follow-ups", "Offers with the customer come back on the day they are due: by email or phone."], ["pq-order", "Orders", "Call-offs and accepted offers checked and created in SAP. The confirmation goes to the customer."], ["service", "Info requests", "Data sheets, delivery dates and technical questions answered from your systems. An ETA change becomes one update."]]], ["Outbound", [["outbound", "Demand Match", "Every customer against their own buying rhythm from SAP. Whoever is overdue is worth a call today."], ["checkin", "Check-ins", "Whoever has not heard from you in weeks gets a short call or email, with a reason to talk."], ["push", "Push products", "Surplus stock and material that has sat too long, each with the customers who fit and a personal email ready."], ["scarce", "Scarce supply", "When demand outruns supply: lock in what is covered, be open about the rest, offer the next lot."], ["gpt", "Ask the AI", "Questions about stock, prices, customers and calls, answered from SAP and the CRM, every answer with its source."]]]],
      s_trust: [["AI writes words, not numbers.", "Prices, quantities, warehouses and weeks come from code and your rules. The AI only writes the text around them."], ["Approve is locked while anything is off.", "If the draft holds a number that is not in the offer, or a promise the offer does not make, it cannot be approved. The reason is shown next to it."], ["Margin below the price band? Your team lead decides.", "Below the band, approval goes to the team lead; below the floor, to the product manager. You see at once who needs to approve."]],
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
      s_roles: [["chart-line-up", "Head of sales", "Your team makes the number without you chasing every request.", ["No request is left waiting: each one sits on a list with its deadline and value.", "Your pricing rules hold for everyone: price bands, scales, the floor, approval levels.", "Scarce material is shared by call-offs, margin and arrival, as a proposal the product manager approves.", "Every step is logged. One switch stops everything."]], ["lightning", "Sales rep", "More offers out. Fewer evenings in Excel.", ["Every morning a finished list: prepared answers and follow-ups, by deadline and value.", "Price-only requests come back with the scale ready.", "If something is missing, DemandMatch says what, “No delivery date given”, instead of guessing.", "You stay in Outlook: the draft lands there, you send it."]], ["handshake", "Your customer", "Gets an answer sooner, and it is right.", ["Their request never sits: the draft is ready before anyone opens it.", "Price, delivery date and data sheet in one reply, no back and forth.", "If they order regularly, sales calls before they have to ask."]]],
      s_roles_ui: [[["Margin within the price band", "Sales"], ["Below the price band", "Team lead"], ["Below the floor", "Product manager"]], [["Medplast only asks for a price", "Scale"], ["1 t", "€1.49/kg"], ["3 t", "€1.44/kg"], ["5 t", "€1.42/kg"]], [["Sandra Brandt · 09:12", "3 t PP 7032E3 by week 4?"], ["Sales · 09:26", "Yes, from Hamburg, €1.38/kg. Offer attached."], ["Answered in", "14 min"]]],
      s_nav_req: "Requests",
      s_req_tag: "ONE INBOX, 20 KINDS OF REQUESTS",
      s_req_h: "Not only quotes.<br><span class=\"mute\">Everything that lands in a sales inbox.</span>",
      s_req_lead: "Most mail to sales is not a quote request. It is a certificate, a data sheet, a delivery date, a price for one more truck. DemandMatch recognises what the customer needs, finds the answer in your ERP, CRM and documents, and prepares the reply.",
      s_req_att: [["Offer_AN-2026-4738.pdf", "Freight table 2026 · DAP Warsaw", "Order A-88412 · 3 lines", "Frame contract RV-07 · 38 t left", "Sample_order_M-1182.pdf"], ["CoA_batch_4471.pdf", "TDS_PA6-GF30_EN.pdf", "SDS_PP-H-7032_EN.pdf", "Compliance_REACH_RoHS.pdf", "Certificate_of_origin_EUR1.pdf"], ["ERP · 18 t in stock, more in week 3", "Shipment DSV 4471 · arrives Thu", "OC_A-88412.pdf", "OC_A-88412_new.pdf", "Master data · octabin 1,000 kg"], ["Draft · follow-up AN-4690", "CoA_batch_4471.pdf", "PP-H 7035 · 42 t in stock", "Invoice_R-2026-1193.pdf", "CRM · change to approve"]], s_req_att_k: "Attachment or source",
      s_req: [["Prices and offers", [["Price request", "The offer with your price rules, freight and margin, ready to send."], ["Freight and Incoterms", "A price DAP Warsaw or FCA Hamburg, from your freight table."], ["Repeat order", "“Same as last time”: the items and quantities of the last order at today’s price."], ["Call-off from a contract", "Checks the quantity left on the contract and confirms at the contract price."], ["Sample request", "A sample order with lot, quantity and delivery address, ready to release."]]], ["Documents", [["Certificate of analysis (CoA)", "Finds the certificate for the exact lot that was delivered and attaches it."], ["Technical data sheet", "The current version for the grade the customer means."], ["Safety data sheet", "The current SDS in the customer’s language."], ["Compliance declarations", "REACH, RoHS, food contact, halal or kosher: the right declaration for the product."], ["Origin and customs", "Supplier’s declaration, certificate of origin and customs tariff number."]]], ["Delivery", [["Availability and lead time", "Stock, inbound and lead time from the ERP, as one date the customer can plan with."], ["Where is my order?", "Order status, carrier and arrival date from the order and the shipping documents."], ["Order confirmation", "The confirmation with prices, quantities and dates, checked against the order."], ["Change of date or quantity", "Checks whether the new date works and prepares the changed confirmation."], ["Packaging and loading", "Bags, octabins or bulk, pallet pattern, loading weight: from the master data."]]], ["After the sale", [["Follow-up", "An offer with no answer for nine days gets a short follow-up draft."], ["Complaint", "Logs it with order and lot, attaches the CoA and drafts a first reply. Quality takes it from there."], ["Substitute grade", "Out of stock or discontinued: suggests an equivalent grade that is available."], ["Invoice copy", "Finds the invoice or delivery note in the ERP and attaches it."], ["New contact or address", "Prepares the change in the CRM. You approve it."]]]],
      s_req_note: "Every answer is a draft. You read it, change it if you like, and send it yourself.",
      s_req_more: "Something else in your inbox? Tell us in the fit check.",
      s_req_prev: "Previous group", s_req_next: "Next group",
      s_req_hint: "Pick a request and see what DemandMatch prepares.",
      s_faq_h: "Questions from sales.",
      s_faq: [["Does DemandMatch send emails by itself?", "No. It prepares offers and replies. Once you approve, the draft sits in your Outlook and you send it yourself."], ["Does DemandMatch replace my job?", "No. It takes the searching, calculating and typing off your hands. The customers, the negotiation and the decision stay with you."], ["What if it misreads a request?", "When DemandMatch is unsure, it does not guess. The request goes to “Needs a look” with the reason in words. And every number in the draft is checked against the offer before you can approve it."], ["Do I have to learn a new system?", "Hardly. You work from one list for today and send from your own Outlook. SAP and the CRM stay as they are. DemandMatch only reads from them."], ["Do our pricing rules apply?", "Yes. Prices come from your rules: price band, scale, framework contract, plus freight to the delivery address. If the margin falls below, the team lead or the product manager decides."], ["How do we start?", "With a free fit check. Then a value assessment and a 30-day pilot on your real data, for one product family and one team. In weeks 3 and 4 your team works with it."]],
      s_end_h: "Show it to your team.<br><span class=\"mute\">Book a fit check, or try it now.</span>",
      s_end_cfo: "For finance: the value calculator",
      s_tag_b: "Your requests", s_tag_s: "Not answered yet",
      s_film_label: "Film: a morning in sales, first by hand, then with DemandMatch", s_film_pause: "Pause the film", s_film_play: "Play the film",
      menu_open: "Open menu", menu_close: "Close menu", menu_label: "Menu",
      rail_label: "Sections", s_show_all: "Show all {n}", rail_go: "Go to card {n}"
    }
  };
  if (window.T_ZH) T.zh = window.T_ZH; // Simplified Chinese ships only with the Chinese pages (assets/js/zh.js), so the others do not carry it

  // ---------------------------------------------------------------- language (+ the shim the app reads)
  // each language is its own written-out page (/ and /en/, built by tools/build.mjs), so crawlers and agents
  // read the text without running scripts. The page's lang decides; old ?lang= links go to the right page.
  let lang = T[root.lang] ? root.lang : 'de';
  const asked = new URLSearchParams(location.search).get('lang');
  if (asked && (T[asked] || root.dataset[asked])) { try { sessionStorage.setItem('dm-lang', asked); } catch {} } // a language link counts for this visit (the script in <head>)
  if (asked && asked !== lang && root.dataset[asked]) { location.replace(root.dataset[asked] + location.hash); }
  const listeners = [];
  window.UI = { get lang() { return lang; }, onLang(fn) { listeners.push(fn); }, t: k => T[lang][k] };

  // the headline is split into words so each one can rise on its own
  const words = s => (lang === 'zh' ? (window.Intl?.Segmenter ? [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(s)].map(x => x.segment) : [s]) : s.split(' '));
  /* the highlighter (brand guide): the one word of the headline that is the match; h1_mark names it per language */
  const split = el => { const mk = el.dataset.split === 'h1' ? T[lang].h1_mark : ''; el.innerHTML = words(T[lang][el.dataset.split]).map((w, i) => `<span class="w" style="--i:${i}"><span>${mk && w.includes(mk) ? w.replace(mk, `<mark class="dm-mark">${mk}</mark>`) : w}</span></span>`).join(lang === 'zh' ? '' : ' '); };

  function apply() {
    const t = T[lang];
    root.lang = lang; document.title = t[root.dataset.title || 'title'];
    qa('[data-t]').forEach(el => { el.textContent = t[el.dataset.t] ?? ''; });
    // the brain stands next to the words "match engine" (Richard, 2026-12-16)
    qa('[data-brain]').forEach(el => { const tx = el.textContent, m = tx.match(/match(?:ing)? engine|匹配引擎/i); if (!m) return;
      const i = m.index; el.textContent = tx.slice(0, i); el.insertAdjacentHTML('beforeend', '<span class="dm-bw"><svg class="dm-bi" viewBox="0 0 16 12" aria-hidden="true"><use href="#dm-brain"/></svg></span>'); el.lastChild.append(m[0]); el.append(tx.slice(i + m[0].length)); });
    qa('[data-th]').forEach(el => { el.innerHTML = t[el.dataset.th] ?? ''; });
    qa('[data-tl]').forEach(el => { if (t[el.dataset.tl]) el.setAttribute('aria-label', t[el.dataset.tl]); }); // a label only, no tooltip (the nav)
    qa('[data-ta]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.ta] ?? ''); if (el.getAttribute('role') !== 'img') el.title = t[el.dataset.ta] ?? ''; }); // no tooltip over a picture (it covered the sales film)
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

  // ---------------------------------------------------------------- the logo (assets/logo/mark.svg): the pixel brain with glasses (Richard,
  // 2026-12-16), since 2026-12-17 in brain pinks (pink logo A, then a little pinker): front rose, back blush; it replaced the two arcs.
  const MARK = `<svg viewBox="0 0 16 12" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="0" width="3.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="0" width="3.5" height="1" fill="#fac3d0"/><rect x="2" y="1" width="3" height="1" fill="#f4a0b4"/><rect x="5" y="1" width="1" height="1" fill="#c9567a"/><rect x="6" y="1" width="1.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="1" width="0.5" height="1" fill="#fac3d0"/><rect x="9" y="1" width="1" height="1" fill="#e5869f"/><rect x="10" y="1" width="4" height="1" fill="#fac3d0"/><rect x="1" y="2" width="1" height="1" fill="#f4a0b4"/><rect x="2" y="2" width="1" height="1" fill="#c9567a"/><rect x="3" y="2" width="3" height="1" fill="#f4a0b4"/><rect x="6" y="2" width="1" height="1" fill="#c9567a"/><rect x="7" y="2" width="0.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="2" width="2.5" height="1" fill="#fac3d0"/><rect x="11" y="2" width="1" height="1" fill="#e5869f"/><rect x="12" y="2" width="3" height="1" fill="#fac3d0"/><rect x="0" y="3" width="3" height="1" fill="#f4a0b4"/><rect x="3" y="3" width="1" height="1" fill="#c9567a"/><rect x="4" y="3" width="3" height="1" fill="#f4a0b4"/><rect x="7" y="3" width="0.5" height="1" fill="#c9567a"/><rect x="8.5" y="3" width="0.5" height="1" fill="#fac3d0"/><rect x="9" y="3" width="1" height="1" fill="#e5869f"/><rect x="10" y="3" width="3" height="1" fill="#fac3d0"/><rect x="13" y="3" width="1" height="1" fill="#e5869f"/><rect x="14" y="3" width="2" height="1" fill="#fac3d0"/><rect x="0" y="4" width="1" height="1" fill="#f4a0b4"/><rect x="1" y="4" width="14" height="1" fill="#1e1a3a"/><rect x="15" y="4" width="1" height="1" fill="#fac3d0"/><rect x="0" y="5" width="1" height="1" fill="#f4a0b4"/><rect x="1" y="5" width="1" height="1" fill="#1e1a3a"/><rect x="2" y="5" width="2" height="1" fill="#f4fbff"/><rect x="4" y="5" width="1" height="1" fill="#1e1a3a"/><rect x="5" y="5" width="1" height="1" fill="#f4fbff"/><rect x="6" y="5" width="1" height="1" fill="#1e1a3a"/><rect x="7" y="5" width="0.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="5" width="0.5" height="1" fill="#fac3d0"/><rect x="9" y="5" width="1" height="1" fill="#1e1a3a"/><rect x="10" y="5" width="1" height="1" fill="#f4fbff"/><rect x="11" y="5" width="1" height="1" fill="#1e1a3a"/><rect x="12" y="5" width="2" height="1" fill="#f4fbff"/><rect x="14" y="5" width="1" height="1" fill="#1e1a3a"/><rect x="15" y="5" width="1" height="1" fill="#fac3d0"/><rect x="0" y="6" width="1" height="1" fill="#f4a0b4"/><rect x="1" y="6" width="1" height="1" fill="#1e1a3a"/><rect x="2" y="6" width="4" height="1" fill="#f4fbff"/><rect x="6" y="6" width="1" height="1" fill="#1e1a3a"/><rect x="7" y="6" width="0.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="6" width="0.5" height="1" fill="#fac3d0"/><rect x="9" y="6" width="1" height="1" fill="#1e1a3a"/><rect x="10" y="6" width="4" height="1" fill="#f4fbff"/><rect x="14" y="6" width="1" height="1" fill="#1e1a3a"/><rect x="15" y="6" width="1" height="1" fill="#fac3d0"/><rect x="0" y="7" width="1" height="1" fill="#f4a0b4"/><rect x="1" y="7" width="6" height="1" fill="#1e1a3a"/><rect x="7" y="7" width="0.5" height="1" fill="#c9567a"/><rect x="8.5" y="7" width="0.5" height="1" fill="#fac3d0"/><rect x="9" y="7" width="6" height="1" fill="#1e1a3a"/><rect x="15" y="7" width="1" height="1" fill="#fac3d0"/><rect x="1" y="8" width="3" height="1" fill="#f4a0b4"/><rect x="4" y="8" width="1" height="1" fill="#c9567a"/><rect x="5" y="8" width="2.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="8" width="0.5" height="1" fill="#fac3d0"/><rect x="9" y="8" width="1" height="1" fill="#e5869f"/><rect x="10" y="8" width="3" height="1" fill="#fac3d0"/><rect x="13" y="8" width="1" height="1" fill="#e5869f"/><rect x="14" y="8" width="1" height="1" fill="#fac3d0"/><rect x="2" y="9" width="1" height="1" fill="#f4a0b4"/><rect x="3" y="9" width="1" height="1" fill="#c9567a"/><rect x="4" y="9" width="3.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="9" width="3.5" height="1" fill="#fac3d0"/><rect x="12" y="9" width="1" height="1" fill="#e5869f"/><rect x="13" y="9" width="1" height="1" fill="#fac3d0"/><rect x="4" y="10" width="3.5" height="1" fill="#f4a0b4"/><rect x="8.5" y="10" width="3.5" height="1" fill="#fac3d0"/><rect x="7" y="11" width="2" height="1" fill="#a84a6a"/></svg>`;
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
    const heroCta = document.querySelector('.hero .cta-row') || document.querySelector('.hero .vn-btn'); // the main page's hero has no buttons (2026-12-12): the Match button stands in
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

/* Films are for watching on the page only (Richard, 2026-12-16: "do not make the videos downloadable, do not make them savable"):
   no download button, no picture in picture, no right-click "Save video as", no dragging the file out. */
(function () {
  function lock(v) {
    v.setAttribute("controlslist", "nodownload noplaybackrate noremoteplayback");
    v.disablePictureInPicture = true;
    v.setAttribute("disablepictureinpicture", "");
    v.setAttribute("disableremoteplayback", "");
    v.setAttribute("draggable", "false");
  }
  function all() { document.querySelectorAll("video").forEach(lock); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", all); else all();
  ["contextmenu", "dragstart"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (e.target && e.target.closest && e.target.closest("video, .wb-film-v")) e.preventDefault(); }, true);
  });
})();
