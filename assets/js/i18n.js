/* Neon Games — EN (default, from HTML) / DE toggle. Persisted in localStorage, overridable via ?lang=de|en */
(function(){
  var DE = {
 "skip": "Zum Inhalt springen",
 "nav.games": "Spiele",
 "nav.about": "Über uns",
 "footer.line": "Gebaut für Retro-Handhelds, SteamOS &amp; Desktop.",
 "footer.license": "MIT-Lizenz",
 "footer.fan": "Nicht-kommerzielles Fan-Projekt · keine Verbindung zu den ursprünglichen Rechteinhabern",
 "hero.eyebrow": "Open Source · Fan-Remakes · Seit 2026",
 "hero.lead": "Unabhängige Open-Source-Fan-Remakes, inspiriert von geliebten Heimcomputer- &amp; Arcade-Klassikern der 80er – neu gebaut für moderne PCs, Linux/SteamOS und Android-Handhelds, mit CRT-Shadern, voller Controller-Unterstützung und ohne Ballast.",
 "hero.cta": "Neon Irata v1.0 entdecken →",
 "hero.cta2": "Alle Spiele",
 "chip.ctrl": "Controller-ready",
 "chip.crt": "CRT-Shader",
 "games.kicker": "Spiele",
 "games.title": "Die Neon-Reihe",
 "games.sub": "Klassisches Gameplay, originalgetreues Tempo, neuer Neon-Anstrich. Eine Seite pro Spiel – mehr folgt.",
 "games.irata.alt": "Titelbild von Neon Irata v1.0",
 "games.irata.status": "v1.0 · Veröffentlicht",
 "games.irata.pitch": "Fan-Remake inspiriert vom C64-Klassiker M.U.L.E. (1983) – Land sichern, M.U.L.E.s ausrüsten, Planeten-Ereignisse überstehen und deine Freunde in Echtzeit-Auktionen ausstechen. Bis zu 4 Spieler, jeder mit eigenem Controller.",
 "games.irata.cta": "Zur Spieleseite →",
 "games.ast.status": "In Entwicklung · Bald verfügbar",
 "games.ast.pitch": "Knackige Arcade-Physik, Pixel-Asteroiden, lila Vektor-Schiff – kommt als Nächstes.",
 "games.ast.cta": "Bleib dran",
 "about.kicker": "Über uns",
 "about.title": "Mit Liebe zu den 80ern gemacht",
 "about.sub": "Neon Games ist ein Ein-Personen-Hobbylabel: Klassiker, die eine Kindheit vor dem C64 und dem Spielautomaten geprägt haben, so neu gebaut, dass sie auf heutigen Handhelds, Steam Decks und Wohnzimmer-PCs richtig gut laufen – Couch-Multiplayer zuerst.",
 "about.f1.t": "Controller zuerst",
 "about.f1.p": "Jedes Spiel ist mit Gamepads vom Sofa aus spielbar – Tastatur und Touch, wo es Sinn ergibt.",
 "about.f2.t": "CRT-Seele",
 "about.f2.p": "Pixelgrafik, Synth-Soundtracks und zuschaltbare CRT-Shader – moderne Auflösung, 1984-Gefühl.",
 "about.f3.t": "Läuft überall",
 "about.f3.p": "Windows, Linux &amp; SteamOS sowie Android-Handhelds wie Ayn Thor und Ayn Odin 2 Portal.",
 "about.notice.t": "Open Source &amp; Fan-Remake-Hinweis",
 "about.notice.p": "Alle Neon Games sind <strong>kostenlose, nicht-kommerzielle Open-Source-Fan-Remakes</strong> unter der <strong>MIT-Lizenz</strong>. Sie entstehen aus Liebe zu klassischen 80er-Spielen und stehen <strong>in keiner Verbindung</strong> zu den ursprünglichen Entwicklern, Publishern oder Rechteinhabern und werden von diesen nicht unterstützt. Alle Originalnamen und Marken gehören ihren jeweiligen Inhabern.",
 "g.eyebrow": "v1.0 · Veröffentlicht · MIT",
 "g.sub": "Inspiriert durch M.U.L.E. (1983) – ein Open-Source-Fan-Remake",
 "g.dl": "⬇ v1.0 herunterladen",
 "g.fb": "💬 Feedback geben",
 "g.chip1": "1–4 Spieler",
 "g.chip2": "Ein Pad pro Spieler",
 "s.kicker": "Screenshots",
 "s.title": "Auf dem Planeten Irata",
 "s.sub": "Echte Spielszenen aus v1.0 – zum Vergrößern einfach anklicken.",
 "shot0.t": "Titelbild",
 "shot0.c": "Synthwave-Titelbild über dem Planeten Irata – mit dem eigenen Synth-Soundtrack des Projekts.",
 "shot1.t": "Landauktion",
 "shot1.c": "Normal &amp; Experte: Biete auf zusätzliche Parzellen, indem du nach oben läufst – je höher, desto höher dein Gebot.",
 "shot2.t": "Kolonie-Stadt",
 "shot2.c": "M.U.L.E. kaufen, für Nahrung, Energie, Smithore oder Crystit ausrüsten – oder dein Glück in der Kneipe versuchen.",
 "shot3.t": "Echtzeit-Auktion",
 "shot3.c": "Verkäufer oben, Käufer unten: In die Handelszone laufen und sich in der Mitte treffen – genau wie 1983.",
 "shot4.t": "Mountain Wampus",
 "shot4.c": "Fang den blinkenden Wampus in den Bergen für einen Geldbonus – mit Fangbild im C64-Stil.",
 "shot5.t": "Landung des Kolonieschiffs",
 "shot5.c": "Das Kolonieschiff setzt auf der Karte auf – eines der animierten Planeten-Ereignisse.",
 "h.kicker": "Das Original",
 "h.title": "M.U.L.E. (1983) – ein Multiplayer-Meilenstein",
 "h.body": "<p>1983 veröffentlichte das kleine Studio <strong>Ozark Softscape</strong> unter Designerin <strong>Danielle Bunten Berry</strong> über die junge Firma Electronic Arts <strong>M.U.L.E.</strong> – zuerst für den <strong>Atari 800</strong>, kurz darauf für den <strong>Commodore 64</strong>. Vier Siedler landen auf dem fernen Planeten Irata, sichern sich Parzellen und rüsten ihre <em>Multiple Use Labor Elements</em> aus, um Nahrung, Energie, Smithore und Crystit zu produzieren.</p><p>Legendär wurde es, weil es Freunde auf dasselbe Sofa holte: <strong>Landvergaben</strong>, bei denen alle um die beste Parzelle rangeln, <strong>Echtzeit-Auktionen</strong>, bei denen Käufer und Verkäufer buchstäblich aufeinander zulaufen, <strong>zufällige Planeten-Ereignisse</strong> von Piratenüberfällen bis Sonnenflecken und der flinke <strong>Mountain Wampus</strong>, der gejagt werden will. Kooperation und Konkurrenz sind perfekt ausbalanciert – verhungert die Kolonie, verlieren alle.</p><p>Über 40 Jahre später wirkt die Mischung aus Wirtschaft, Chaos und Sofa-Geplänkel noch immer frisch. Viele Designer zählen es zu ihren Lieblingsspielen, und Will Wright widmete Die Sims dem Andenken an Dani Bunten Berry.</p>",
 "h.quote": "Neon Irata ist unser Dankesbrief: Regeln und Tempo des C64-Originals, gemalt in Synthwave-Neon.",
 "f.year": "Erschienen",
 "f.dev": "Entwickler",
 "f.design": "Game-Design",
 "f.pub": "Publisher",
 "f.sys": "Systeme",
 "f.players": "Spieler",
 "f.players.v": "1–4, gleichzeitig",
 "f.planet": "Planet",
 "f.planet.v": "Irata („Atari“ rückwärts)",
 "n.kicker": "Was ist neu",
 "n.title": "Das steckt in Neon Irata v1.0",
 "n1.t": "3 klassische Schwierigkeitsstufen",
 "n1.p": "Anfänger (6 Runden, Nahrung/Energie/Smithore), Normal (Landauktionen, 6 oder 12 Runden) und Experte (12 Runden mit Crystit, Bodenproben und Landauktionen) – wie auf dem C64.",
 "n2.t": "Alle 8 Planeten-Ereignisse",
 "n2.p": "Eigene Retro-Animationen und Synth-Sounds für jedes Ereignis, das klassische Mountain-Wampus-Fangbild und die Landung des Kolonieschiffs.",
 "n3.t": "Gelände &amp; Auktionsgefühl",
 "n3.p": "Gelände-Effizienz als Produktionssymbole pro Parzelle und ein authentisches, entspanntes Auktionstempo.",
 "n4.t": "CRT, Sprachen, Anzeige",
 "n4.p": "Umschaltbare CRT-Shader-Modi, deutsche &amp; englische Oberfläche, Vollbild / 1920×1080 / 1280×720 im Fenster.",
 "n5.t": "Überall nativ",
 "n5.p": "Läuft nativ unter Windows, Linux/SteamOS und auf Android-Handhelds – getestet auf Ayn Thor und Ayn Odin 2 Portal.",
 "n6.t": "Couch-Multiplayer",
 "n6.p": "1–4 Spieler, jeder mit eigenem Controller – freie Plätze übernehmen Computer-Siedler.",
 "d.kicker": "Download",
 "d.title": "Neon Irata v1.0 holen",
 "d.sub": "Kostenlos und Open Source. Wähle deine Plattform – alle Dateien liegen auf GitHub Releases.",
 "dl.btn": "Herunterladen",
 "d.win": "<li>In einen eigenen Ordner entpacken.</li><li><code>NeonIrata.exe</code> starten (alles ist eingebettet).</li><li>SmartScreen-Warnung? „Weitere Informationen“ → „Trotzdem ausführen“.</li>",
 "d.apk": "<li>APK auf Handheld oder Smartphone kopieren.</li><li>„Unbekannte Apps installieren“ für den Dateimanager erlauben.</li><li>Touch-Steuerung lässt sich in den Optionen ein-/ausschalten.</li>",
 "d.tgz": "<li><code>tar xzf NeonIrata-v1.0-Linux.tar.gz</code></li><li>Im neuen Ordner <code>./start.sh</code> starten.</li><li>SteamOS: <code>start.sh</code> als Nicht-Steam-Spiel hinzufügen.</li>",
 "d.deb": "<li><code>sudo apt install ./NeonIrata-v1.0-Linux.deb</code></li><li>„Neon Irata“ aus dem Menü starten oder <code>neon-irata</code> ausführen.</li><li>Nur amd64.</li>",
 "sa.alt": "Neon Irata Steam-Grafiken: Wide Capsule 920×430",
 "sa.tag": "Optional · Steam / SteamOS / Steam Deck",
 "sa.t": "Steam-Grafikpaket",
 "sa.p": "Eigene Bibliotheksgrafiken für Neon Irata als Nicht-Steam-Spiel: Grid / Hochformat-Cover (600×900), Wide Capsule (920×430), Hero-Banner (1920×620), transparentes Logo und Icon (256×256). Mit EN/DE-README, die erklärt, welches Bild in welchen Steam-Slot gehört.",
 "sa.btn": "⬇ Grafikpaket herunterladen",
 "d.all": "Prüfsummen, Release-Notes &amp; alle Dateien:",
 "q.title": "Controller &amp; Plattformen",
 "q1.q": "Mein Controller wird unter Linux / SteamOS nicht erkannt – was tun?",
 "q1.a": "<p>Native <strong>XInput</strong>-Controller (z. B. der GameSir Cyclone 2) funktionieren unter Linux, Zorin OS und SteamOS direkt – einstecken und losspielen.</p><p class=\"tip\">💡 <strong>Tipp:</strong> Nicht-XInput- oder kabelgebundene Fremd-Pads werden unter Linux nicht direkt erkannt? Neon Irata als <strong>Nicht-Steam-Spiel</strong> hinzufügen und über <strong>Steam (Steam Input)</strong> starten – Steam übersetzt das Pad in ein Standard-XInput-Gerät und alles läuft.</p>",
 "q2.q": "Wie füge ich Neon Irata zu Steam / SteamOS hinzu?",
 "q2.a": "<p>Steam → <em>Spiele</em> → <em>Ein Nicht-Steam-Spiel hinzufügen</em> → <code>start.sh</code> (tar.gz) bzw. <code>/usr/bin/neon-irata</code> (.deb) auswählen. Auf Steam Deck / SteamOS einmal im Desktop-Modus erledigen, danach im Gaming-Modus starten.</p><p>Lieber die Windows-Version unter Proton? <code>NeonIrata.exe</code> hinzufügen und unter <em>Eigenschaften → Kompatibilität</em> eine Proton-Version erzwingen.</p>",
 "q3.q": "Läuft es auf Android-Handhelds?",
 "q3.a": "<p>Ja – die APK ist auf <strong>Ayn Thor</strong> und <strong>Ayn Odin 2 Portal</strong> mit den eingebauten Controls getestet. Auf Smartphones kannst du in den Optionen das optionale <strong>Touch-Overlay</strong> (digitales Steuerkreuz + Tasten) einschalten.</p>",
 "q4.q": "Wie viele Spieler? Können sich mehrere ein Pad teilen?",
 "q4.a": "<p>1–4 Spieler, <strong>ein Controller (oder die Tastatur) pro Spieler</strong>. Mit A auf dem eigenen Pad beitreten; freie Plätze übernehmen Computer-Siedler.</p>",
 "q5.q": "Das Fenster reagiert nach dem Vergrößern nicht mehr?",
 "q5.a": "<p>Genau deshalb nutzt v1.0 feste Anzeigemodi: Vollbild, 1920×1080 oder 1280×720 unter <em>Optionen → Anzeige</em> wählen.</p>",
 "fb.kicker": "Feedback · Neon Irata",
 "fb.title": "Hilf mit, die Kolonie auszubalancieren",
 "fb.sub": "Feedback zu Gameplay und Balancing ist sehr willkommen – vor allem aus längeren Partien auf Normal und Experte (hallo, TechDweeb-Discord-Tester!). Feedback bleibt pro Spiel sauber getrennt.",
 "fb.gh.t": "GitHub-Issue eröffnen",
 "fb.gh.p": "Der schnellste Weg für ausführliche Berichte – bereits für Neon Irata markiert.",
 "fb.gh.fb": "💡 Gameplay-Feedback",
 "fb.gh.bug": "🐞 Fehler melden",
 "fb.cm.t": "Kommentare",
 "fb.cm.ph": "<b>Kommentare folgen in Kürze</b><br>Das Diskussionsforum (GitHub Discussions via giscus) wird gerade eingerichtet. Bis dahin bitte die Issue-Buttons oben oder das Formular nutzen.",
 "fb.form.t": "Schnelles Feedback – ohne Login",
 "fb.form.game": "Spiel",
 "fb.form.cat": "Kategorie",
 "fb.form.plat": "Plattform",
 "opt.gp": "Gameplay",
 "opt.bal": "Balancing",
 "opt.bug": "Fehler",
 "opt.idea": "Idee",
 "opt.phone": "Android-Smartphone",
 "fb.form.name": "Name (optional)",
 "fb.form.name.ph": "Spheroid-Fan",
 "fb.form.msg": "Nachricht",
 "fb.form.msg.ph": "Was hat super funktioniert, was fühlt sich falsch an? Schwierigkeit, Runden, Preise …",
 "fb.form.send": "Feedback senden",
 "fb.form.note": "Bis der Formular-Dienst aktiviert ist, öffnet „Senden“ stattdessen ein vorausgefülltes GitHub-Issue.",
 "l.t": "Lizenz &amp; Haftungsausschluss",
 "l.p": "Neon Irata steht unter der <strong>MIT-Lizenz</strong>. Es ist ein <strong>kostenloses, nicht-kommerzielles Fan-Remake</strong> „inspiriert durch M.U.L.E.“ und steht in keiner Verbindung zu Ozark Softscape, Electronic Arts oder anderen Rechteinhabern und wird von diesen nicht unterstützt. M.U.L.E. und alle zugehörigen Namen sind Marken ihrer jeweiligen Inhaber. Schrift: VT323 (SIL Open Font License).",
 "js.msgReq": "Bitte schreib eine kurze Nachricht.",
 "js.sending": "Wird gesendet …",
 "js.ok": "Danke! Dein Feedback ist angekommen.",
 "js.err": "Senden fehlgeschlagen – bitte nutze den GitHub-Button.",
 "js.gh": "Vorausgefülltes GitHub-Issue wurde in einem neuen Tab geöffnet.",
 "js.crt": "CRT-Scanlines",
 "js.close": "Schließen",
 "js.prev": "Zurück",
 "js.next": "Weiter"
};
  var EN_JS = {"js.msgReq":"Please write a short message.","js.sending":"Sending…","js.ok":"Thanks! Your feedback has arrived.","js.err":"Sending failed — please use the GitHub button.","js.gh":"A pre-filled GitHub issue was opened in a new tab.","js.crt":"CRT scanlines","js.close":"Close","js.prev":"Previous","js.next":"Next"};
  var KEY = 'ng-lang', cache = new WeakMap(), current = 'en';
  function remember(el, type){ var m = cache.get(el) || {}; if(!(type in m)){ m[type] = type==='html' ? el.innerHTML : el.getAttribute(type); cache.set(el, m);} return m[type]; }
  function apply(lang){
    current = lang === 'de' ? 'de' : 'en';
    document.documentElement.lang = current;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var en = remember(el,'html'), k = el.getAttribute('data-i18n');
      el.innerHTML = (current==='de' && DE[k]) ? DE[k] : en;
    });
    [['data-i18n-alt','alt'],['data-i18n-placeholder','placeholder']].forEach(function(p){
      document.querySelectorAll('['+p[0]+']').forEach(function(el){
        var en = remember(el,p[1]), k = el.getAttribute(p[0]);
        el.setAttribute(p[1], (current==='de' && DE[k]) ? DE[k].replace(/<[^>]+>/g,'') : en);
      });
    });
    document.querySelectorAll('.lang [data-lang]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.getAttribute('data-lang')===current)); });
    try{ localStorage.setItem(KEY, current); }catch(e){}
    document.dispatchEvent(new CustomEvent('ng:lang', {detail:current}));
  }
  window.NG_I18N = { t:function(k){ return current==='de' ? (DE[k]||EN_JS[k]||k) : (EN_JS[k]||k); }, lang:function(){return current;}, set:apply };
  var q = new URLSearchParams(location.search).get('lang'), stored = null;
  try{ stored = localStorage.getItem(KEY); }catch(e){}
  var initial = (q==='de'||q==='en') ? q : (stored || 'en');
  function init(){
    document.querySelectorAll('.lang [data-lang]').forEach(function(b){ b.addEventListener('click', function(){ apply(b.getAttribute('data-lang')); }); });
    apply(initial);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
