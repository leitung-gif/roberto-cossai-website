(function () {
  "use strict";

  const sieTexte = {
  "Hast du Schwierigkeiten, diese Website zu nutzen? Oder brauchst du einen Inhalt in einem anderen Format?": "Haben Sie Schwierigkeiten, diese Website zu nutzen? Oder brauchen Sie einen Inhalt in einem anderen Format?",
  "Schreib mir an": "Schreiben Sie mir an",
  "Wenn möglich, nenn die betroffene Seite und beschreib kurz, wobei du Unterstützung brauchst.": "Wenn möglich, nennen Sie die betroffene Seite und beschreiben Sie kurz, wobei Sie Unterstützung brauchen.",
  "Deine Nachricht konnte nicht gesendet werden. Versuch es noch einmal oder nutz den E-Mail-Link unter dem Formular.": "Ihre Nachricht konnte nicht gesendet werden. Versuchen Sie es noch einmal oder nutzen Sie den E-Mail-Link unter dem Formular.",
  "Hoi, ich bin Roberto.": "Grüezi, ich bin Roberto Cossai.",
  "Vier Fragen an dich": "Vier Fragen an Sie",
  "Wo drückt es dich?": "Wo drückt es bei Ihnen?",
  "Wähle eine Frage und schreib mir, was du erlebt hast oder was dir auffällt.": "Wählen Sie eine Frage und schreiben Sie mir, was Sie erlebt haben oder was Ihnen auffällt.",
  "Welcher Behördengang kostet dich oder deinen Betrieb unnötig Zeit?": "Welcher Behördengang kostet Sie oder Ihren Betrieb unnötig Zeit?",
  "Wo war der Weg zum Arzt oder ins Spital für dich zu weit?": "Wo war der Weg zum Arzt oder ins Spital für Sie zu weit?",
  "Wann hast du dich in Luzern unsicher gefühlt, unterwegs, zu Hause oder im Netz?": "Wann haben Sie sich in Luzern unsicher gefühlt, unterwegs, zu Hause oder im Netz?",
  "Was du von mir erwarten darfst": "Was Sie von mir erwarten dürfen",
  "Ich frage nach, bevor ich urteile, und nehme ernst, was du mir erzählst.": "Ich frage nach, bevor ich urteile, und nehme ernst, was Sie mir erzählen.",
  "Ich nenne dir den nächsten Schritt, den ich machen kann. Sage ich ihn zu, melde ich mich wieder und erzähle dir, was daraus geworden ist, auch wenn sich wenig bewegt hat.": "Ich nenne Ihnen den nächsten Schritt, den ich machen kann. Sage ich ihn zu, melde ich mich wieder und erzähle Ihnen, was daraus geworden ist, auch wenn sich wenig bewegt hat.",
  "Was du mir geschildert hast.": "Was Sie mir geschildert haben.",
  "Bis wann du wieder von mir hörst.": "Bis wann Sie wieder von mir hören.",
  "So wählst du mich": "So wählen Sie mich",
  "Mein Name darf insgesamt zweimal auf dem Wahlzettel stehen. Steht er auf der FDP-Liste einmal, schreib ihn von Hand in eine freie Zeile. Ist keine Zeile frei, streich dafür einen anderen Namen. Steht mein Name schon zweimal auf der Liste, musst du nichts ändern.": "Mein Name darf insgesamt zweimal auf dem Wahlzettel stehen. Steht er einmal auf der FDP-Liste, schreiben Sie ihn von Hand in eine freie Zeile. Ist keine Zeile frei, streichen Sie dafür einen anderen Namen. Steht mein Name schon zweimal auf der Liste, brauchen Sie nichts zu ändern.",
  "Unterschreib den Stimmrechtsausweis. Gib das Rücksendekuvert so früh zur Post, dass es bis Freitag, 19. März 2027, bei der Stadt Luzern eintrifft. Du kannst es auch direkt in einen dafür vorgesehenen Briefkasten der Stadt einwerfen.": "Unterschreiben Sie den Stimmrechtsausweis. Geben Sie das Rücksendekuvert so früh zur Post, dass es bis Freitag, 19. März 2027, bei der Stadt Luzern eintrifft. Sie können es auch direkt in einen dafür vorgesehenen Briefkasten der Stadt einwerfen.",
  "Am Sonntag, 21. März 2027, im Urnenlokal. Ort und Öffnungszeiten findest du in deinen Wahlunterlagen.": "Am Sonntag, 21. März 2027, im Urnenlokal. Ort und Öffnungszeiten finden Sie in Ihren Wahlunterlagen.",
  "Dein Thema war oben nicht dabei? Oder du hast eine Idee, was in Luzern besser laufen könnte? Schreib mir. Mein Team und ich lesen jede Nachricht.": "War Ihr Thema oben nicht dabei? Oder haben Sie eine Idee, was in Luzern besser laufen könnte? Schreiben Sie mir. Mein Team und ich lesen jede Nachricht.",
  "Schreib mir, was du erlebt hast, was dir auffällt oder was in Luzern besser laufen könnte. Mein Team und ich lesen jede Nachricht. Sage ich dir einen nächsten Schritt zu, erfährst du, was daraus geworden ist.": "Schreiben Sie mir, was Sie erlebt haben, was Ihnen auffällt oder was in Luzern besser laufen könnte. Mein Team und ich lesen jede Nachricht. Sage ich Ihnen einen nächsten Schritt zu, erfahren Sie, was daraus geworden ist.",
  "Dein Anliegen": "Ihr Anliegen",
  "Was ist passiert oder was schlägst du vor? Wenn es um einen bestimmten Ort geht, nenn ihn.": "Was ist passiert oder was schlagen Sie vor? Wenn es um einen bestimmten Ort geht, nennen Sie ihn bitte.",
  "Deine Nachricht dient der Kontaktaufnahme und Rückmeldung. Eine Veröffentlichung braucht deine separate Freigabe.": "Ihre Nachricht dient der Kontaktaufnahme und Rückmeldung. Für eine Veröffentlichung brauchen wir Ihre separate Freigabe.",
  "Lieber per E-Mail? Schreib direkt an": "Lieber per E-Mail? Schreiben Sie direkt an",
  "Wie wir mit deinen Angaben umgehen, steht im": "Wie wir mit Ihren Angaben umgehen, steht im",
  "Wenn wir deinen Beitrag veröffentlichen möchten, zeigen wir dir den genauen Wortlaut und die Angaben, die daneben stehen würden. Du entscheidest, ob du diesen Eintrag separat freigibst.": "Wenn wir Ihren Beitrag veröffentlichen möchten, zeigen wir Ihnen den genauen Wortlaut und die Angaben, die daneben stehen würden. Sie entscheiden, ob Sie diesen Eintrag separat freigeben.",
  "Wenn du Gewalt erlebt hast und Unterstützung suchst:": "Wenn Sie Gewalt erlebt haben und Unterstützung suchen:",
  "Hier erscheinen ausgewählte Rückmeldungen nach Prüfung und separater Freigabe. Ob dein Vorname oder dein Quartier erscheint, klären wir vorab mit dir.": "Hier erscheinen ausgewählte Rückmeldungen nach Prüfung und separater Freigabe. Ob Ihr Vorname oder Ihr Quartier erscheint, klären wir vorab mit Ihnen.",
  "Gib ein Thema oder einen Betreff ein.": "Geben Sie ein Thema oder einen Betreff ein.",
  "Beschreib bitte dein Anliegen.": "Beschreiben Sie bitte Ihr Anliegen.",
  "Bitte gib deinen Namen an.": "Bitte geben Sie Ihren Namen an.",
  "Bitte gib eine gültige E-Mail-Adresse ein.": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
  "Danke, deine Nachricht ist angekommen. Wir melden uns bei dir.": "Besten Dank, Ihre Nachricht ist angekommen. Wir melden uns bei Ihnen.",
  "Deine Nachricht konnte nicht gesendet werden. Versuch es noch einmal oder schreib direkt an hallo@robertocossai.ch.": "Ihre Nachricht konnte nicht gesendet werden. Versuchen Sie es noch einmal oder schreiben Sie direkt an hallo@robertocossai.ch.",
  "Wann hast du dich unterwegs unsicher gefühlt, weil du Gewalt erlebt oder befürchtet hast?": "Wann haben Sie sich unterwegs unsicher gefühlt, weil Sie Gewalt erlebt oder befürchtet haben?",
  "Wo du mich triffst": "Wo Sie mich treffen",
  "Schreib in höchstens 140 Zeichen, was dir in Luzern wichtig ist. Ich lese jeden Eintrag. Was ich freigebe, erscheint hier unter dem Thema, das du gewählt hast.": "Schreiben Sie in höchstens 140 Zeichen, was Ihnen in Luzern wichtig ist. Ich lese jeden Eintrag. Was ich freigebe, erscheint hier unter dem Thema, das Sie gewählt haben.",
  "Dein Eintrag für die Pinnwand": "Ihr Eintrag für die Pinnwand",
  "Was fällt dir auf oder was wünschst du dir? Bitte schreib keine Namen, Adressen, E-Mail-Adressen, Telefonnummern oder andere Angaben, an denen man dich oder andere erkennen kann.": "Was fällt Ihnen auf oder was wünschen Sie sich? Bitte schreiben Sie keine Namen, Adressen, E-Mail-Adressen, Telefonnummern oder andere Angaben, an denen man Sie oder andere erkennen kann.",
  "Möchtest du mir persönlich schreiben?": "Möchten Sie mir persönlich schreiben?",
  "So kommt dein Eintrag an die Pinnwand": "So kommt Ihr Eintrag an die Pinnwand",
  "Du wählst ein Thema und schreibst, was dir wichtig ist.": "Sie wählen ein Thema und schreiben, was Ihnen wichtig ist.",
  "Ein Eintrag an der Pinnwand heisst nicht, dass ich ihm zustimme. Soll ein Eintrag entfernt werden, schreib mir den Wortlaut an": "Ein Eintrag an der Pinnwand heisst nicht, dass ich ihm zustimme. Soll ein Eintrag entfernt werden, schreiben Sie mir den Wortlaut an",
  ". Wenn du uns per Post schreiben möchtest, zum Beispiel für ein Auskunftsgesuch, teilen wir dir auf Anfrage eine Postadresse mit.": ". Wenn Sie uns per Post schreiben möchten, zum Beispiel für ein Auskunftsgesuch, teilen wir Ihnen auf Anfrage eine Postadresse mit.",
  "(Wix): schützen die Schnittstellen vor Missbrauch, bis du den Browser schliesst.": "(Wix): schützen die Schnittstellen vor Missbrauch, bis Sie den Browser schliessen.",
  "(Wix): nur in Browsern, die bestimmte Sicherheitsfunktionen nicht unterstützen, bis du den Browser schliesst.": "(Wix): nur in Browsern, die bestimmte Sicherheitsfunktionen nicht unterstützen, bis Sie den Browser schliessen.",
  "Dazu legt das Skript von Wix im Speicher deines Browsers eine Sitzungskennung ab (": "Dazu legt das Skript von Wix im Speicher Ihres Browsers eine Sitzungskennung ab (",
  ", bis du den Tab schliesst) und einen technischen Eintrag (": ", bis Sie den Tab schliessen) und einen technischen Eintrag (",
  "). Du kannst Cookies und Websitedaten in deinem Browser jederzeit löschen oder sperren.": "). Sie können Cookies und Websitedaten in Ihrem Browser jederzeit löschen oder sperren.",
  "Termine, Positionen und weitere Inhalte pflegen wir bei Wix (Wix.com Ltd., Israel). Damit du den aktuellen Stand siehst, ruft dein Browser diese Inhalte schon beim Seitenaufruf bei Wix ab (www.wixapis.com). Dabei erhält Wix technische Angaben wie deine IP-Adresse und Browserinformationen. Wix nennt als Rechenzentrumsstandorte die USA und Irland. Für Übermittlungen in Länder ohne angemessenen Datenschutz stützt sich Wix nach eigenen Angaben auf Standarddatenschutzklauseln.": "Termine, Positionen und weitere Inhalte pflegen wir bei Wix (Wix.com Ltd., Israel). Damit Sie den aktuellen Stand sehen, ruft Ihr Browser diese Inhalte schon beim Seitenaufruf bei Wix ab (www.wixapis.com). Dabei erhält Wix technische Angaben wie Ihre IP-Adresse und Browserinformationen. Wix nennt als Rechenzentrumsstandorte die USA und Irland. Für Übermittlungen in Länder ohne angemessenen Datenschutz stützt sich Wix nach eigenen Angaben auf Standarddatenschutzklauseln.",
  "Wenn du ein eingebettetes YouTube-Video startest, lädt dein Browser den Videoplayer. Vorher stellt unsere Website keine Verbindung zu YouTube her. Mit dem Start erhält Google (Google Ireland Limited, Irland, und Google LLC, USA) technische Daten wie deine IP-Adresse und Angaben zur Wiedergabe und kann Cookies oder ähnliche Technologien einsetzen. Google LLC ist nach dem Swiss-U.S. Data Privacy Framework zertifiziert. Weitere Informationen findest du in der": "Wenn Sie ein eingebettetes YouTube-Video starten, lädt Ihr Browser den Videoplayer. Vorher stellt unsere Website keine Verbindung zu YouTube her. Mit dem Start erhält Google (Google Ireland Limited, Irland, und Google LLC, USA) technische Daten wie Ihre IP-Adresse und Angaben zur Wiedergabe und kann Cookies oder ähnliche Technologien einsetzen. Google LLC ist nach dem Swiss-U.S. Data Privacy Framework zertifiziert. Weitere Informationen finden Sie in der",
  "Wenn du das Formular": "Wenn Sie das Formular",
  "abschickst, übermittelt dein Browser Thema, Anliegen, Name, Quartier (freiwillig), E-Mail-Adresse, deine Angabe zu Rückfragen und die Seite, von der aus du schreibst, an Wix (siehe «Hosting»). Wix erhält dabei auch technische Angaben wie deine IP-Adresse. Wix speichert die Nachricht in einer geschützten Sammlung, die nur Roberto Cossai und sein Kampagnenteam lesen können, und meldet den Eingang per E-Mail an hallo@robertocossai.ch, ohne den Inhalt der Nachricht.": "abschicken, übermittelt Ihr Browser Thema, Anliegen, Name, Quartier (freiwillig), E-Mail-Adresse, Ihre Angabe zu Rückfragen und die Seite, von der aus Sie schreiben, an Wix (siehe «Hosting»). Wix erhält dabei auch technische Angaben wie Ihre IP-Adresse. Wix speichert die Nachricht in einer geschützten Sammlung, die nur Roberto Cossai und sein Kampagnenteam lesen können, und meldet den Eingang per E-Mail an hallo@robertocossai.ch, ohne den Inhalt der Nachricht.",
  "Schreibst du uns direkt per E-Mail, erhalten wir deine Nachricht über unser Postfach bei Infomaniak Network SA in der Schweiz. Wir nutzen deine Angaben, um dein Anliegen zu bearbeiten, dir zu antworten und dir eine Rückmeldung zu geben, wenn wir einen nächsten Schritt zugesagt haben.": "Schreiben Sie uns direkt per E-Mail, erhalten wir Ihre Nachricht über unser Postfach bei Infomaniak Network SA in der Schweiz. Wir nutzen Ihre Angaben, um Ihr Anliegen zu bearbeiten, Ihnen zu antworten und Ihnen eine Rückmeldung zu geben, wenn wir einen nächsten Schritt zugesagt haben.",
  "Unser E-Mail-Dienstleister verarbeitet deine Nachricht für den Empfang und die Bereitstellung im Postfach. Wir leiten dein Anliegen nicht an die Partei weiter. Wenn wir bei einer Behörde nachfragen, geben wir Angaben, die dich identifizieren, nur mit deiner vorherigen Zustimmung weiter. Gesetzlich vorgeschriebene Bekanntgaben bleiben vorbehalten.": "Unser E-Mail-Dienstleister verarbeitet Ihre Nachricht für den Empfang und die Bereitstellung im Postfach. Wir leiten Ihr Anliegen nicht an die Partei weiter. Wenn wir bei einer Behörde nachfragen, geben wir Angaben, die Sie identifizieren, nur mit Ihrer vorherigen Zustimmung weiter. Gesetzlich vorgeschriebene Bekanntgaben bleiben vorbehalten.",
  "Wer uns schreibt, gibt damit unter Umständen eine politische Haltung preis. Solche Angaben sind besonders schützenswert. Wir bearbeiten nur, was für dein Anliegen nötig ist.": "Wer uns schreibt, gibt damit unter Umständen eine politische Haltung preis. Solche Angaben sind besonders schützenswert. Wir bearbeiten nur, was für Ihr Anliegen nötig ist.",
  "An der Pinnwand kannst du einen kurzen Eintrag hinterlassen. Das Formular fragt weder nach deinem Namen noch nach deiner E-Mail-Adresse. Bitte schreib keine Angaben in den Text, an denen man dich oder andere Personen erkennen kann.": "An der Pinnwand können Sie einen kurzen Eintrag hinterlassen. Das Formular fragt weder nach Ihrem Namen noch nach Ihrer E-Mail-Adresse. Bitte schreiben Sie keine Angaben in den Text, an denen man Sie oder andere Personen erkennen kann.",
  "Beim Absenden übermittelt dein Browser Thema und Text an Wix (siehe «Inhalte aus dem Content-System»). Wix erhält dabei auch technische Angaben wie deine IP-Adresse. In der Pinnwand-Sammlung speichern wir Thema, Text und Zeitpunkt. Neue Einträge liegen in einer geschützten Sammlung, die nur Roberto Cossai und sein Kampagnenteam lesen können. Wix meldet den Eingang per E-Mail an hallo@robertocossai.ch, ohne den Text des Eintrags. Erst wenn ein Eintrag freigegeben ist, kopiert Wix Thema und Text in die öffentliche Sammlung, aus der die Pinnwand liest.": "Beim Absenden übermittelt Ihr Browser Thema und Text an Wix (siehe «Inhalte aus dem Content-System»). Wix erhält dabei auch technische Angaben wie Ihre IP-Adresse. In der Pinnwand-Sammlung speichern wir Thema, Text und Zeitpunkt. Neue Einträge liegen in einer geschützten Sammlung, die nur Roberto Cossai und sein Kampagnenteam lesen können. Wix meldet den Eingang per E-Mail an hallo@robertocossai.ch, ohne den Text des Eintrags. Erst wenn ein Eintrag freigegeben ist, kopiert Wix Thema und Text in die öffentliche Sammlung, aus der die Pinnwand liest.",
  "Roberto Cossai liest die Einträge und entscheidet, welche er zur Veröffentlichung freigibt. Abgelehnte Einträge löschen wir nach der Prüfung. Spätestens drei Monate nach der Wahl löschen wir alle übrigen Einträge, auch die veröffentlichten. Soll ein Eintrag früher entfernt werden, schreib uns den Wortlaut an": "Roberto Cossai liest die Einträge und entscheidet, welche er zur Veröffentlichung freigibt. Abgelehnte Einträge löschen wir nach der Prüfung. Spätestens drei Monate nach der Wahl löschen wir alle übrigen Einträge, auch die veröffentlichten. Soll ein Eintrag früher entfernt werden, schreiben Sie uns den Wortlaut an",
  "Wenn wir eine Rückmeldung oder einen Eintrag unter «Nimm mech bim Wort» veröffentlichen möchten, schicken wir dir vorher den genauen Wortlaut und die Angaben, die daneben erscheinen würden. Wir veröffentlichen den Eintrag erst, wenn du diese Fassung ausdrücklich freigibst. Ändern sich der Inhalt oder die Angaben zu dir, holen wir deine Freigabe erneut ein. Du kannst deine Freigabe jederzeit per E-Mail an": "Wenn wir eine Rückmeldung oder einen Eintrag unter «Nimm mech bim Wort» veröffentlichen möchten, schicken wir Ihnen vorher den genauen Wortlaut und die Angaben, die daneben erscheinen würden. Wir veröffentlichen den Eintrag erst, wenn Sie diese Fassung ausdrücklich freigeben. Ändern sich der Inhalt oder die Angaben zu Ihnen, holen wir Ihre Freigabe erneut ein. Sie können Ihre Freigabe jederzeit per E-Mail an",
  "Wir löschen Anliegen, auch in der Sammlung bei Wix, spätestens drei Monate nach der Wahl. Haben wir dir einen nächsten Schritt zugesagt, löschen wir deine Angaben spätestens drei Monate nach unserer letzten Rückmeldung. Veröffentlichte Einträge bleiben online, bis du deine Freigabe widerrufst oder die Website eingestellt wird. Vorbehalten bleiben gesetzliche Aufbewahrungspflichten.": "Wir löschen Anliegen, auch in der Sammlung bei Wix, spätestens drei Monate nach der Wahl. Haben wir Ihnen einen nächsten Schritt zugesagt, löschen wir Ihre Angaben spätestens drei Monate nach unserer letzten Rückmeldung. Veröffentlichte Einträge bleiben online, bis Sie Ihre Freigabe widerrufen oder die Website eingestellt wird. Vorbehalten bleiben gesetzliche Aufbewahrungspflichten.",
  "Deine Rechte": "Ihre Rechte",
  "Du kannst Auskunft über deine Daten verlangen und unrichtige Daten berichtigen lassen. Soweit die gesetzlichen Voraussetzungen erfüllt sind, kannst du deine Daten auch löschen lassen, der Bearbeitung widersprechen und deine Daten herausverlangen. Schreib dafür an": "Sie können Auskunft über Ihre Daten verlangen und unrichtige Daten berichtigen lassen. Soweit die gesetzlichen Voraussetzungen erfüllt sind, können Sie Ihre Daten auch löschen lassen, der Bearbeitung widersprechen und Ihre Daten herausverlangen. Schreiben Sie dafür an",
  ". Wenn du der Meinung bist, dass wir das Datenschutzrecht verletzen, kannst du beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)": ". Wenn Sie der Meinung sind, dass wir das Datenschutzrecht verletzen, können Sie beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)",
  "Wann hast du in der Schule, in der Lehre oder im Beruf gemerkt, dass dir etwas fehlt, um weiterzukommen?": "Wann haben Sie in der Schule, in der Lehre oder im Beruf gemerkt, dass Ihnen etwas fehlt, um weiterzukommen?",
  "Wo verlierst du unterwegs Zeit oder fühlst dich unsicher, zu Fuss, mit dem Velo, mit Bus und Bahn oder im Auto?": "Wo verlieren Sie unterwegs Zeit oder fühlen sich unsicher, zu Fuss, mit dem Velo, mit Bus und Bahn oder im Auto?",
  "Wo merkst du, dass der Kanton sein Geld gut einsetzt, und wo könnte er damit mehr erreichen?": "Wo merken Sie, dass der Kanton sein Geld gut einsetzt, und wo könnte er damit mehr erreichen?",
  "Eine Inkassoforderung für ein Abo, das du nie abgeschlossen hast. Eine gefälschte Mahnung per E-Mail. Ein Anruf von jemandem, der sich als Polizist ausgibt. Wer betrogen wird, soll bei der Luzerner Polizei an einer Stelle erfahren, wohin er sich wendet und was er für eine Anzeige aufbewahren muss.": "Eine Inkassoforderung für ein Abo, das Sie nie abgeschlossen haben. Eine gefälschte Mahnung per E-Mail. Ein Anruf von jemandem, der sich als Polizist ausgibt. Wer betrogen wird, soll bei der Luzerner Polizei an einer Stelle erfahren, wohin er sich wendet und was er für eine Anzeige aufbewahren muss.",
  "Wenn du mir begegnest: Sprich mich an.": "Wenn Sie mir begegnen, sprechen Sie mich an.",
  "Deine Nachricht ist gerade angekommen. Warte bitte eine Minute, bevor du die nächste schickst.": "Ihre Nachricht ist gerade angekommen. Warten Sie bitte eine Minute, bevor Sie die nächste schicken.",
  "Das hat nicht geklappt. Schreib mir direkt per E-Mail.": "Das hat nicht geklappt. Schreiben Sie mir direkt per E-Mail.",
  "Wähl ein Thema.": "Wählen Sie ein Thema.",
  "Schreib in ein paar Worten, was dir wichtig ist.": "Schreiben Sie in ein paar Worten, was Ihnen wichtig ist.",
  "Dein letzter Eintrag ist gerade angekommen. Warte bitte eine Minute, bevor du den nächsten abschickst.": "Ihr letzter Eintrag ist gerade angekommen. Warten Sie bitte eine Minute, bevor Sie den nächsten abschicken.",
  "Dein Eintrag konnte nicht gesendet werden. Versuch es noch einmal oder schreib mir an hallo@robertocossai.ch.": "Ihr Eintrag konnte nicht gesendet werden. Versuchen Sie es noch einmal oder schreiben Sie mir an hallo@robertocossai.ch.",
  "Danke, dein Eintrag ist angekommen. Er erscheint an der Pinnwand, wenn ich ihn freigebe.": "Danke, Ihr Eintrag ist angekommen. Er erscheint an der Pinnwand, wenn ich ihn freigebe.",
  "Die Pinnwand konnte gerade nicht geladen werden. Versuch es gleich noch einmal.": "Die Pinnwand konnte gerade nicht geladen werden. Versuchen Sie es gleich noch einmal.",
  "Säg’s churz.": "Fassen Sie sich kurz."
};
  const speicherSchluessel = "robertocossai-ansprache";
  const haupt = document.querySelector("main");
  const marke = document.querySelector(".kopf-marke");
  if (!haupt || !marke) return;

  const schalter = document.createElement("div");
  schalter.className = "ansprache";
  schalter.setAttribute("role", "group");
  schalter.setAttribute("aria-label", "Anrede");
  schalter.innerHTML =
    '<span class="ansprache-felder"><button type="button" data-form="du">Du</button>' +
    '<button type="button" data-form="sie">Sie</button></span>';
  const knoepfe = schalter.querySelectorAll("button");
  const originalTexte = new WeakMap();
  const originalAttribute = new WeakMap();
  const attribute = ["placeholder", "aria-label"];
  const ausnahmen = "script,style,textarea,template,blockquote,.stimme,.bb-wolke,.bb-liste,[data-cms='gesagt']:not(.meldungen-leer)";
  let modus = "du";
  try {
    if (localStorage.getItem(speicherSchluessel) === "sie") modus = "sie";
  } catch (_) {
    // Auf dieser Seite funktioniert die Auswahl auch ohne lokalen Speicher.
  }

  function sieFassung(quelltext, element) {
    const text = quelltext.trim().replace(/\s+/g, " ");
    if (Object.hasOwn(sieTexte, text)) return quelltext.replace(quelltext.trim(), sieTexte[text]);
    if (element.classList.contains("bb-leer")) {
      return quelltext.replace(" Der erste Eintrag kann deiner sein.", " Der erste Eintrag kann von Ihnen sein.");
    }
    return quelltext;
  }

  function umstellenText(knoten) {
    const el = knoten.parentElement;
    if (!el || el.closest(ausnahmen)) return;

    let text = knoten.data;
    const gespeichert = originalTexte.get(knoten);
    if (gespeichert && gespeichert.ziel === text) text = gespeichert.quelle;
    const ziel = modus === "sie" ? sieFassung(text, el) : text;
    if (ziel !== text) originalTexte.set(knoten, { quelle: text, ziel });
    else originalTexte.delete(knoten);
    if (knoten.data !== ziel) knoten.data = ziel;

    if (el.lang === "gsw" && ziel !== text) {
      el.lang = "de-CH";
      el.dataset.anspracheSprache = "gsw";
    } else if (modus === "du" && el.dataset.anspracheSprache) {
      el.lang = el.dataset.anspracheSprache;
      delete el.dataset.anspracheSprache;
    }
  }

  function umstellenAttribut(element, name) {
    if (element.closest(ausnahmen)) return;
    const wert = element.getAttribute(name);
    let vorher = originalAttribute.get(element);
    if (!vorher) {
      vorher = new Map();
      originalAttribute.set(element, vorher);
    }
    const gespeichert = vorher.get(name);
    const quelle = gespeichert && gespeichert.ziel === wert ? gespeichert.quelle : wert;
    const ziel = quelle && modus === "sie" ? sieFassung(quelle, element) : quelle;
    if (ziel !== quelle) vorher.set(name, { quelle, ziel });
    else vorher.delete(name);
    if (wert !== ziel) element.setAttribute(name, ziel);
  }

  function umstellenBereich(wurzel) {
    if (wurzel.nodeType === Node.TEXT_NODE) {
      umstellenText(wurzel);
      return;
    }
    if (wurzel.nodeType !== Node.ELEMENT_NODE || wurzel.closest(ausnahmen)) return;
    const baum = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
    while (baum.nextNode()) umstellenText(baum.currentNode);
    for (const name of attribute) {
      if (wurzel.hasAttribute(name)) umstellenAttribut(wurzel, name);
    }
    for (const element of wurzel.querySelectorAll(attribute.map(name => "[" + name + "]").join(","))) {
      for (const name of attribute) {
        if (element.hasAttribute(name)) umstellenAttribut(element, name);
      }
    }
  }

  function anzeigen(neu) {
    modus = neu;
    schalter.dataset.aktiv = modus;
    for (const knopf of knoepfe) knopf.setAttribute("aria-pressed", String(knopf.dataset.form === modus));
    umstellenBereich(haupt);
  }

  for (const knopf of knoepfe) {
    knopf.addEventListener("click", () => {
      anzeigen(knopf.dataset.form);
      try { localStorage.setItem(speicherSchluessel, modus); } catch (_) {}
    });
  }
  window.addEventListener("storage", event => {
    if (event.key === speicherSchluessel) anzeigen(event.newValue === "sie" ? "sie" : "du");
  });
  marke.after(schalter);
  anzeigen(modus);

  const beobachter = new MutationObserver(aenderungen => {
    for (const aenderung of aenderungen) {
      if (aenderung.type === "attributes") umstellenAttribut(aenderung.target, aenderung.attributeName);
      else if (aenderung.type === "characterData") umstellenText(aenderung.target);
      else for (const knoten of aenderung.addedNodes) umstellenBereich(knoten);
    }
  });
  beobachter.observe(haupt, { subtree: true, childList: true, characterData: true, attributeFilter: attribute });
}());
