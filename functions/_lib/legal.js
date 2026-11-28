// Rechtstexte (Stand: November 2026). Im Admin unter „Texte & Recht“ änderbar.
// Hinweis: nach bestem Wissen erstellt, ersetzt keine anwaltliche Prüfung.
const MAIL = 'gizem@visit-coffee.com';
const M = `<a href="mailto:${MAIL}">${MAIL}</a>`;

export const LEGAL = {
  impressum: `<h3>Angaben gemäß § 5 DDG</h3>
<p>The Visit Macherei GmbH<br>Sponholzstr. 7<br>12159 Berlin</p>
<h3>Betriebsstätte (Café &amp; Rösterei)</h3>
<p>The Visit Coffee Roastery<br>Die Macherei (M40)<br>Hallesches Ufer 40<br>10963 Berlin</p>
<h3>Vertreten durch</h3>
<p>Gizem Buse Bakıcı (Geschäftsführerin)</p>
<h3>Registereintrag</h3>
<p>Handelsregister: Amtsgericht Charlottenburg (Berlin)<br>Registernummer: HRB 282937 B</p>
<h3>Kontakt</h3>
<p>E-Mail: ${M}<br>oder über das Kontaktformular auf dieser Website</p>
<h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
<p>Gizem Buse Bakıcı, Anschrift wie oben</p>
<h3>Verbraucherstreitbeilegung</h3>
<p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).</p>
<h3>Haftung für Inhalte und Links</h3>
<p>Wir erstellen die Inhalte dieser Website mit Sorgfalt, übernehmen aber keine Gewähr für Vollständigkeit und Aktualität (z.&nbsp;B. von Preisen oder Öffnungszeiten). Für Inhalte externer Websites, auf die wir verlinken, ist allein der jeweilige Anbieter verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar; bei Bekanntwerden entfernen wir solche Links umgehend.</p>
<h3>Urheberrecht</h3>
<p>Texte, Fotos und Logos auf dieser Website gehören der The Visit Macherei GmbH bzw. den jeweiligen Rechteinhabern. Eine Verwendung ist nur mit unserer Zustimmung erlaubt. Einzelne Stimmungsbilder stammen von Unsplash (Unsplash-Lizenz).</p>`,

  datenschutz: `<p><strong>Stand: November 2026</strong></p>
<h3>1. Verantwortlicher</h3>
<p>The Visit Macherei GmbH, vertreten durch die Geschäftsführerin Gizem Buse Bakıcı<br>Sponholzstr. 7, 12159 Berlin<br>E-Mail: ${M}</p>
<p>Ein Datenschutzbeauftragter ist nicht benannt, da keine gesetzliche Pflicht besteht.</p>
<h3>2. Überblick</h3>
<p>Diese Website verwendet <strong>keine Tracking- oder Analyse-Tools, keine Werbe-Cookies und keine Social-Media-Plugins</strong>, die beim Seitenaufruf automatisch Daten senden. Personenbezogene Daten verarbeiten wir nur, soweit es für den Betrieb der Website und die Bearbeitung Ihrer Anfragen nötig ist.</p>
<h3>3. Hosting und Server-Logfiles</h3>
<p>Die Website wird über Cloudflare Pages betrieben (Cloudflare, Inc., USA; in der EU vertreten durch Cloudflare Germany GmbH). Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browser und Betriebssystem. Das dient der sicheren und schnellen Auslieferung sowie der Abwehr von Angriffen (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert; zusätzlich gilt der Auftragsverarbeitungsvertrag von Cloudflare mit EU-Standardvertragsklauseln.</p>
<h3>4. Kontakt-, Bestell- und Reservierungsanfragen</h3>
<p>Wenn Sie ein Formular auf dieser Website nutzen, speichern wir Ihre Angaben (z.&nbsp;B. Name, E-Mail, Telefon, Nachricht, Bestellung) sowie Zeitpunkt und IP-Adresse der Anfrage. Die Angaben benötigen wir, um Ihre Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO); IP-Adresse und Zeitpunkt nutzen wir zum Schutz vor Missbrauch und Spam (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden in einer Datenbank bei Cloudflare (siehe Nr. 3) gespeichert und nur von uns eingesehen.</p>
<p>Wir löschen die Daten, sobald Ihre Anfrage abschließend bearbeitet ist, es sei denn, gesetzliche Aufbewahrungspflichten (z.&nbsp;B. für Geschäftsbriefe und Rechnungen nach HGB/AO, 6 bzw. 8 Jahre) stehen dem entgegen.</p>
<h3>5. Kontakt per E-Mail</h3>
<p>Wenn Sie uns eine E-Mail schreiben, verarbeiten wir Ihre E-Mail-Adresse und den Inhalt, um Ihnen zu antworten (Art. 6 Abs. 1 lit. b bzw. f DSGVO).</p>
<h3>6. Newsletter / Benachrichtigungen</h3>
<p>Wenn Sie sich für Neuigkeiten eintragen, speichern wir Ihre E-Mail-Adresse auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie können die Einwilligung jederzeit widerrufen, z.&nbsp;B. per E-Mail an ${M}. Danach löschen wir Ihre Adresse.</p>
<h3>7. Schriften</h3>
<p>Die Schriftarten (Playfair Display, Inter, Cormorant Garamond) sind lokal auf unserem Server gespeichert. Es wird dafür keine Verbindung zu Google aufgebaut.</p>
<h3>8. Inhalte von externen Servern beim Seitenaufruf</h3>
<p>Für Darstellung und Symbole lädt die Seite Programmbibliotheken von externen Servern: Tailwind CSS (cdn.tailwindcss.com, Tailwind Labs Inc., USA) und Lucide-Symbole (unpkg.com). Einzelne Stimmungsbilder werden von images.unsplash.com (Unsplash Inc.) geladen. Dabei wird Ihre IP-Adresse technisch bedingt an diese Anbieter übertragen. Rechtsgrundlage ist unser berechtigtes Interesse an einer funktionierenden und ansprechenden Darstellung (Art. 6 Abs. 1 lit. f DSGVO).</p>
<h3>9. Karten und Videos – erst nach Klick</h3>
<p>Google Maps (Google Ireland Limited) sowie Videos von YouTube (im erweiterten Datenschutzmodus, youtube-nocookie.com), Instagram und Facebook (Meta Platforms Ireland Ltd.), TikTok (TikTok Technology Limited, Irland) oder Vimeo (Vimeo.com, Inc., USA) werden <strong>erst geladen, wenn Sie auf „Karte laden“ bzw. „Video laden“ klicken</strong>. Erst dann werden Daten (u.&nbsp;a. IP-Adresse) an den jeweiligen Anbieter übertragen; dieser kann auch Cookies setzen. Rechtsgrundlage ist Ihre Einwilligung durch den Klick (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Bei Anbietern in den USA kann eine Übermittlung in die USA stattfinden; Google, Meta und Vimeo sind nach dem EU-US Data Privacy Framework zertifiziert.</p>
<h3>10. Links zu sozialen Netzwerken</h3>
<p>Unsere Social-Media-Symbole sind einfache Links. Daten werden erst übertragen, wenn Sie einen Link anklicken und die Seite des Netzwerks öffnen; dort gilt dessen Datenschutzerklärung.</p>
<h3>11. Speicherung im Browser</h3>
<p>Wir setzen keine Cookies. Im lokalen Speicher Ihres Browsers (localStorage) merken wir uns nur, ob Sie das helle oder dunkle Design gewählt haben. Diese Angabe verlässt Ihr Gerät nicht und ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).</p>
<h3>12. Verschlüsselung</h3>
<p>Die Website wird ausschließlich verschlüsselt über HTTPS (TLS) ausgeliefert.</p>
<h3>13. Ihre Rechte</h3>
<p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Eine Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3). Schreiben Sie dazu einfach an ${M}.</p>
<p>Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, z.&nbsp;B. bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin.</p>
<h3>14. Pflicht zur Angabe von Daten</h3>
<p>Die Angabe von Daten in den Formularen ist freiwillig. Ohne Kontaktdaten können wir Ihre Anfrage jedoch nicht beantworten.</p>`,

  agb: `<p><strong>Allgemeine Geschäftsbedingungen der The Visit Macherei GmbH („The Visit Coffee Roastery“) – Stand: November 2026</strong></p>
<h3>§ 1 Geltungsbereich</h3>
<p>Diese AGB gelten für Bestellanfragen, Tischreservierungen, Veranstaltungen (z.&nbsp;B. Dinner-Events) und Catering der The Visit Macherei GmbH, Sponholzstr. 7, 12159 Berlin, Betriebsstätte Die Macherei (M40), Hallesches Ufer 40, 10963 Berlin. Abweichende Vereinbarungen im Einzelfall (z.&nbsp;B. in einem Catering-Angebot) gehen vor.</p>
<h3>§ 2 Angebote und Preise</h3>
<p>Speisekarte, Preise und Angebote auf dieser Website sind unverbindlich und können sich ändern. Maßgeblich ist das Angebot im Café zum Zeitpunkt der Bestellung. Alle Preise sind Endpreise in Euro inklusive gesetzlicher Mehrwertsteuer.</p>
<h3>§ 3 Bestellanfragen über die Website</h3>
<p>Das Bestellformular ist eine <strong>unverbindliche Anfrage</strong>. Ein Vertrag entsteht erst, wenn wir die Bestellung bestätigen (z.&nbsp;B. per E-Mail) oder Ihnen die Ware übergeben. Bestellungen werden im Café abgeholt; eine Lieferung über diese Website bieten wir nicht an. Bezahlt wird bei Abholung vor Ort.</p>
<p>Soweit ein Fernabsatzvertrag vorliegt, besteht kein Widerrufsrecht für schnell verderbliche oder nach Ihren Wünschen zubereitete Speisen und Getränke (§ 312g Abs. 2 Nr. 1 und 2 BGB) sowie für Leistungen der Gastronomie und Freizeitveranstaltungen zu einem festen Termin (§ 312g Abs. 2 Nr. 9 BGB).</p>
<h3>§ 4 Tischreservierungen</h3>
<p>Reservierungen sind nach unserer Bestätigung verbindlich. Wir halten den Tisch 15 Minuten nach der vereinbarten Zeit frei. Bitte sagen Sie ab, sobald Sie wissen, dass Sie nicht kommen können.</p>
<h3>§ 5 Veranstaltungen (z.&nbsp;B. Dinner-Events)</h3>
<p>Die Teilnahme ist nach unserer Bestätigung verbindlich. Es gilt der in der Ausschreibung genannte Preis pro Person; bezahlt wird vor Ort, sofern nichts anderes vereinbart ist. Eine Absage ist <strong>bis 48 Stunden vor Beginn kostenfrei</strong>. Bei späterer Absage oder Nichterscheinen können wir den vereinbarten Preis abzüglich ersparter Aufwendungen verlangen; Ihnen bleibt der Nachweis, dass uns kein oder ein geringerer Schaden entstanden ist. Ersatzgäste sind nach Absprache möglich. Kleine Änderungen im Ablauf oder Menü behalten wir uns vor, wenn der Charakter der Veranstaltung gleich bleibt. Muss eine Veranstaltung von uns abgesagt werden, erstatten wir bereits gezahlte Beträge vollständig.</p>
<h3>§ 6 Catering und Gruppen</h3>
<p>Für Catering und größere Gruppen erstellen wir ein individuelles Angebot. Es gelten die dort genannten Leistungen, Preise und Bedingungen; ist dort nichts geregelt, gilt § 5 entsprechend.</p>
<h3>§ 7 Allergene und Zusatzstoffe</h3>
<p>Informationen zu Allergenen und Zusatzstoffen erhalten Sie auf Nachfrage bei unserem Team. Bitte teilen Sie uns Allergien und Unverträglichkeiten bei Bestellung oder Reservierung mit. Da in unserer Küche viele Zutaten verarbeitet werden, können Spuren von Allergenen nicht ausgeschlossen werden.</p>
<h3>§ 8 Haftung</h3>
<p>Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Bei leichter Fahrlässigkeit haften wir nur bei Verletzung wesentlicher Vertragspflichten und begrenzt auf den vorhersehbaren, typischen Schaden. Die Haftung nach dem Produkthaftungsgesetz bleibt unberührt.</p>
<h3>§ 9 Schlussbestimmungen</h3>
<p>Es gilt das Recht der Bundesrepublik Deutschland. Gegenüber Verbrauchern gilt dies nur, soweit nicht zwingende Verbraucherschutzvorschriften des Staates ihres gewöhnlichen Aufenthalts entgegenstehen. Sollte eine Bestimmung unwirksam sein, bleiben die übrigen Bestimmungen wirksam.</p>`,
};
