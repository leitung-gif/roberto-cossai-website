/* Roberto Cossai. Ohne dieses Skript bleibt alles lesbar und die Navigation offen. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  function fokusAmSprungziel() {
    if (location.hash !== "#was-mich-gepraegt-hat" && location.hash !== "#email-kontakt") return;
    var ziel = document.getElementById(location.hash.slice(1));
    if (ziel) ziel.focus();
  }
  fokusAmSprungziel();
  window.addEventListener("hashchange", fokusAmSprungziel);

  var knopf = document.querySelector(".menue-knopf");
  var nav = document.querySelector(".nav");
  if (knopf && nav) {
    knopf.addEventListener("click", function () {
      var offen = nav.classList.toggle("offen");
      knopf.setAttribute("aria-expanded", offen ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("offen")) {
        nav.classList.remove("offen");
        knopf.setAttribute("aria-expanded", "false");
        knopf.focus();
      }
    });
  }

  // Die Fehlerübersicht verwendet dieselben Meldungen wie die Formularfelder.
  document.querySelectorAll("form").forEach(function (form) {
    var uebersicht = form.querySelector("[data-fehleruebersicht]");
    if (!uebersicht) return;
    form.addEventListener("formularpruefung", function () {
      var liste = uebersicht.querySelector("ul");
      liste.replaceChildren();
      form.querySelectorAll('.fehler:not(:empty)').forEach(function (meldung) {
        var feld = document.getElementById(meldung.dataset.ziel || meldung.dataset.fehler);
        if (!feld) return;
        var eintrag = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + feld.id;
        link.textContent = meldung.textContent;
        link.addEventListener("click", function (e) { e.preventDefault(); feld.focus(); });
        eintrag.appendChild(link);
        liste.appendChild(eintrag);
      });
      uebersicht.hidden = !liste.children.length;
      if (!uebersicht.hidden) uebersicht.focus();
    });
  });

  // Mobil: fester Knopf weicht, solange ein anderer Aufruf im Bild ist
  var aufrufe = document.querySelectorAll(".hero-aktion, .schluss-text .knopf, form[data-modus]");
  if (aufrufe.length && "IntersectionObserver" in window) {
    var sichtbar = new Set();
    var beobachter = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (x) { if (x.isIntersecting) sichtbar.add(x.target); else sichtbar.delete(x.target); });
      document.body.classList.toggle("aktion-sichtbar", sichtbar.size > 0);
    });
    aufrufe.forEach(function (a) { beobachter.observe(a); });
  }

  // Filme: YouTube lädt erst nach dem Klick (youtube-nocookie). Ohne ID ist die Tafel ein gewöhnlicher Link.
  var ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-youtube]").forEach(function (film) {
    var id = film.dataset.youtube, start = film.querySelector(".film-start");
    if (!id || !start) return;
    start.addEventListener("click", function (e) {
      e.preventDefault();
      var rahmen = document.createElement("iframe");
      rahmen.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&cc_load_policy=1";
      rahmen.title = start.getAttribute("aria-label") || "Video von Roberto Cossai";
      rahmen.allow = "autoplay; encrypted-media; fullscreen";
      rahmen.allowFullscreen = true;
      film.replaceChildren(rahmen);
    });
  });

  // Stimmen: Knöpfe führen die Spur, Wischen und Tastatur gehen ohne sie
  var spur = document.querySelector(".stimmen-spur");
  if (spur) {
    var steuerung = document.querySelector(".stimmen-steuerung");
    var zahl = steuerung.querySelector(".stimmen-zahl");
    var knoepfe = steuerung.querySelectorAll("button");
    var karten = spur.children;
    var statusStimme = steuerung.querySelector(".stimmen-meldung");
    var aktuell = function () {
      var best = 0, abstand = Infinity;
      for (var i = 0; i < karten.length; i++) {
        var d = Math.abs(karten[i].offsetLeft - karten[0].offsetLeft - spur.scrollLeft);
        if (d < abstand) { abstand = d; best = i; }
      }
      return best;
    };
    var melden = function () {
      steuerung.hidden = karten.length < 2;
      if (!karten.length) return;
      var i = aktuell();
      var ende = spur.scrollLeft + spur.clientWidth >= spur.scrollWidth - 2;
      zahl.textContent = (i + 1) + " von " + karten.length;
      knoepfe[0].setAttribute("aria-disabled", String(spur.scrollLeft < 2));
      knoepfe[1].setAttribute("aria-disabled", String(ende));
    };
    function kartenposition(karte) {
      return Math.min(karte.offsetLeft - karten[0].offsetLeft, spur.scrollWidth - spur.clientWidth);
    }
    knoepfe.forEach(function (k) {
      k.addEventListener("click", function () {
        if (!karten.length || k.getAttribute("aria-disabled") === "true") return;
        var richtung = Number(k.dataset.schritt);
        var ziel = Array.from(karten).filter(function (karte) {
          return (kartenposition(karte) - spur.scrollLeft) * richtung > 2;
        });
        var karte = richtung < 0 ? ziel[ziel.length - 1] : ziel[0];
        if (!karte) return;
        var name = karte.querySelector(".stimme-wer .balken");
        statusStimme.textContent = "Stimme " + (Array.from(karten).indexOf(karte) + 1) + " von " + karten.length +
          (name ? ", " + name.textContent : "");
        spur.scrollTo({ left: kartenposition(karte), behavior: ruhig ? "auto" : "smooth" });
      });
    });
    var wartet = false;
    spur.addEventListener("scroll", function () {
      if (wartet) return;
      wartet = true;
      requestAnimationFrame(function () { wartet = false; melden(); });
    }, { passive: true });
    new MutationObserver(melden).observe(spur, { childList: true });
    window.addEventListener("resize", melden);
    melden();
  }

  // Tage bis zur Wahl, immer aktuell
  document.querySelectorAll("[data-wahl]").forEach(function (x) {
    var tage = Math.ceil((new Date(2027, 2, 21) - new Date()) / 864e5);
    if (tage > 1) x.textContent = "noch " + tage + " Tage";
    else if (tage === 1) x.textContent = "noch 1 Tag";
    else x.textContent = "Wahltag";
  });

  // Kontakt: Thema aus dem Aufruf übernehmen, damit der erste Schritt schon getan ist
  var ortFeld = document.getElementById("ort");
  var liste = document.getElementById("themen-liste");
  var themen = liste ? JSON.parse(liste.textContent) : {};
  var gewaehlt = new URLSearchParams(location.search).get("thema");
  if (ortFeld && themen[gewaehlt]) ortFeld.value = themen[gewaehlt];

  var start = Date.now();
  document.querySelectorAll("form[data-modus]").forEach(function (form) {
    var antwort = form.querySelector(".antwort");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var gut = true;
      form.querySelectorAll("[required]").forEach(function (feld) {
        var meldung = form.querySelector('[data-fehler="' + feld.id + '"]');
        var ok = feld.checkValidity() && (feld.type === "checkbox" || Boolean(feld.value.trim()));
        if (ok) feld.removeAttribute("aria-invalid");
        else feld.setAttribute("aria-invalid", "true");
        if (meldung) {
          meldung.textContent = ok ? "" : feld.dataset.meldung;
          var beschreibung = (feld.getAttribute("aria-describedby") || "").split(/\s+/).filter(function (id) { return id && id !== meldung.id; });
          if (!ok) beschreibung.push(meldung.id);
          if (beschreibung.length) feld.setAttribute("aria-describedby", beschreibung.join(" "));
          else feld.removeAttribute("aria-describedby");
        }
        gut = gut && ok;
      });
      form.dispatchEvent(new Event("formularpruefung"));
      if (!gut) return;
      var topf = form.querySelector(".topf input");
      if ((topf && topf.value) || Date.now() - start < 2000) return;
      if (form.dataset.modus === "wix") {
        // Nachricht in die private Wix-Sammlung (nur Admin liest), Wix meldet sie an hallo@robertocossai.ch
        var feld = function (id) { var f = form.querySelector("#" + id); return f ? (f.type === "checkbox" ? f.checked : f.value.replace(/\s+$/, "").trim()) : ""; };
        var knopfSenden = form.querySelector('button[type="submit"]');
        var melden = function (text, gut) {
          antwort.textContent = text;
          antwort.classList.toggle("gut", !!gut);
          antwort.classList.toggle("fehlschlag", !gut);
        };
        if (Date.now() - (form._zuletzt || 0) < 60000) { melden("Deine Nachricht ist gerade angekommen. Warte bitte eine Minute, bevor du die nächste schickst.", true); return; }
        var API = "https://www.wixapis.com/";
        var post = function (pfad, body, tok) {
          var kopf = { "Content-Type": "application/json" };
          if (tok) kopf.Authorization = tok;
          return fetch(API + pfad, { method: "POST", headers: kopf, body: JSON.stringify(body) }).then(function (r) {
            if (!r.ok) throw new Error(r.status);
            return r.json();
          });
        };
        var daten = {
          title: feld("ort"),
          anliegen: feld("anliegen"),
          name: feld("name"),
          quartier: feld("quartier"),
          email: feld("email"),
          rueckfrage: feld("rueckfrage"),
          seite: location.pathname + location.search
        };
        if (knopfSenden.getAttribute("aria-disabled") === "true") return;
        knopfSenden.setAttribute("aria-disabled", "true");
        var knopfText = knopfSenden.textContent;
        knopfSenden.textContent = "Wird gesendet …";
        post("oauth2/token", { clientId: "e3e490e0-547d-42ad-becf-f52c5acb338f", grantType: "anonymous" }).then(function (d) {
          return post("wix-data/v2/items", { dataCollectionId: form.dataset.sammlung, dataItem: { data: daten } }, d.access_token);
        }).then(function () {
          form._zuletzt = Date.now();
          form.reset();
          melden(form.dataset.danke, true);
        }).catch(function () {
          melden(form.dataset.fehlschlag, false);
        }).then(function () {
          knopfSenden.removeAttribute("aria-disabled");
          knopfSenden.textContent = knopfText;
        });
        return;
      }
      if (form.dataset.modus === "mail") {
        // Entwurf ohne Server: Nachricht an das Postfach, veröffentlicht wird nur nach Prüfung
        var wert = function (id) { var f = form.querySelector("#" + id); return f ? (f.type === "checkbox" ? (f.checked ? "ja" : "nein") : f.value.trim()) : ""; };
        var text = "Thema oder Betreff: " + wert("ort") + "\n\n" + wert("anliegen") + "\n\nName: " + wert("name") +
          "\nQuartier: " + wert("quartier") + "\nE-Mail: " + wert("email") +
          "\nNachfragen erlaubt: " + wert("rueckfrage");
        location.href = "mailto:" + form.dataset.mail + "?subject=" + encodeURIComponent("Säg mer, wo: " + wert("ort")) + "&body=" + encodeURIComponent(text);
        antwort.textContent = form.dataset.danke;
        return;
      }
      if (form.dataset.modus === "prototyp") {
        antwort.textContent = form.dataset.danke + " (Vorschau: nichts wurde gesendet.)";
        form.reset();
        return;
      }
      fetch(form.action, { method: "POST", body: new FormData(form) }).then(function (r) {
        return r.ok ? r.json() : { success: false };
      }).then(function (d) {
        antwort.textContent = d.success ? form.dataset.danke : "Das hat nicht geklappt. Schreib mir direkt per E-Mail.";
        if (d.success) form.reset();
      }).catch(function () {
        antwort.textContent = "Das hat nicht geklappt. Schreib mir direkt per E-Mail.";
      });
    });
  });
})();

/* Kopf: oben das Hauptlogo, nach dem Scrollen das Monogramm. Hysterese gegen Flackern. */
(function () {
  var kopf = document.querySelector(".kopf");
  if (!kopf) return;
  var kompakt = false;
  function pruefe() {
    var y = window.scrollY || 0;
    if (!kompakt && y > 160) { kompakt = true; kopf.classList.add("kompakt"); }
    else if (kompakt && y < 40) { kompakt = false; kopf.classList.remove("kompakt"); }
  }
  window.addEventListener("scroll", pruefe, { passive: true });
  pruefe();
})();
