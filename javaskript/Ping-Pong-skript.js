// ===== Einstellungen =====
var spielfeld_x = 800;
var spielfeld_y = 600;
var ballgross_x = 20;
var ballgross_y = 20;
var ball_start_speed = 5;                   // Geschwindigkeit beim Anstoß (Pixel pro Schritt)
var ball_max_speed = 14;                    // schneller wird der Ball nicht
var ball_x = spielfeld_x/2 - ballgross_x/2;
var ball_y = spielfeld_y/2 - ballgross_y/2;
var ball_speed = ball_start_speed;
var ballrichtung_x = 1;                     // 1 = nach rechts, -1 = nach links
var ballrichtung_y = 1;                     // -1 bis 1: negativ = nach oben, positiv = nach unten
var s1gross_x = 15;
var s1gross_y = 75;
var s2gross_x = 15;
var s2gross_y = 75;
var s1_x = 10;                              // Abstand Schläger 1 vom linken Rand
var s1_y = spielfeld_y/2 - s1gross_y/2;     // Schläger 1 startet in der Mitte
var s2_x = 10;                              // Abstand Schläger 2 vom rechten Rand
var s2_y = spielfeld_y/2 - s2gross_y/2;
var punkte1 = 0;
var punkte2 = 0;
var sb = 8;                                 // Schrittweite der Schläger pro Spielschritt
var gewinnpunkte_zwei = 5;                  // 2 Spieler: Wer zuerst so viele Punkte hat, gewinnt
var gewinnpunkte_solo = 10;                 // 1 Spieler: Wer zuerst so viele Punkte hat, gewinnt

// Punkte, die der Spieler im Modus "1 Spieler" für einen Sieg bekommt
var punkte_sieg = 1000;                     // Grundwert für jeden Sieg
var punkte_pro_differenz = 100;             // pro Punkt Vorsprung (10:3 sind 7 Punkte Differenz)
var zeit_ziel = 300;                        // bis zu so vielen Sekunden gibt es einen Zeitbonus
var punkte_pro_sekunde = 10;                // Zeitbonus: pro Sekunde, die er unter zeit_ziel bleibt
var modus = 2;                              // 1 = allein gegen den Computer, 2 = zwei Spieler
var ki_speed = 5;                           // wie schnell der Computer-Schläger fährt (kleiner = leichter)
var ki_fehler = 0;                          // wie weit der Computer danebenzielt (wird immer neu ausgewürfelt)

// ===== Spielzustand =====
var timer;                                  // die Spielschleife (setInterval)
var pause;                                  // die kurze Pause nach einem Punkt (setTimeout)
var laeuft = false;                         // true, solange der Ball fliegt
var spielende = false;                      // true, wenn jemand gewonnen hat
var startzeit = 0;                          // wann das Spiel begonnen hat (0 = noch nicht gestartet)
var endpunkte = 0;                          // Punkte des Spielers nach einem Sieg gegen den Computer
var tasten = { W: false, S: false, O: false, L: false, ARROWUP: false, ARROWDOWN: false };   // welche Tasten gerade gedrückt sind

// Zeichnet Ball und Schläger an ihre aktuelle Position
function zeichne() {
    $("#ball").css("left", ball_x + "px").css("top", ball_y + "px");
    $("#s1").css("left", s1_x + "px").css("top", s1_y + "px");
    $("#s2").css("right", s2_x + "px").css("top", s2_y + "px");
}

// Ball in die Mitte, Geschwindigkeit zurück auf Start. richtung: 1 = nach rechts, -1 = nach links
function ballAnstoss(richtung) {
    ball_x = spielfeld_x/2 - ballgross_x/2;
    ball_y = spielfeld_y/2 - ballgross_y/2;
    ball_speed = ball_start_speed;
    ballrichtung_x = richtung;
    ballrichtung_y = (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.5);   // leicht schräg
    ki_fehler = (Math.random() * 2 - 1) * 30;
}

// Meldung unter den Knöpfen (leer = nichts anzeigen)
function zeigeMeldung(text) {
    $("#meldung").html(text);
}

// Der Computer steuert Schläger 2: Er fährt dem Ball nach, aber nur mit begrenzter Geschwindigkeit
function computerSchlaeger() {
    var ziel;
    if (ballrichtung_x > 0) {
        ziel = ball_y + ballgross_y/2 + ki_fehler;   // Ball kommt auf ihn zu: folgen (mit kleinem Fehler)
    } else {
        ziel = spielfeld_y/2;                        // Ball fliegt weg: zurück zur Mitte
    }
    var mitte = s2_y + s2gross_y/2;
    if (ziel < mitte - 6) {                          // 6 Pixel Toleranz, damit er nicht zittert
        s2_y = s2_y - ki_speed;
    } else if (ziel > mitte + 6) {
        s2_y = s2_y + ki_speed;
    }
}

// Schläger bewegen, solange die Taste gedrückt ist (so können beide Spieler gleichzeitig fahren)
function bewegeSchlaeger() {
    // Spieler 1: W/S, im Modus "1 Spieler" zusätzlich die Pfeiltasten
    if (tasten.W || (modus == 1 && tasten.ARROWUP)) { s1_y = s1_y - sb; }
    if (tasten.S || (modus == 1 && tasten.ARROWDOWN)) { s1_y = s1_y + sb; }
    // Spieler 2: der Computer oder die Tasten O/L
    if (modus == 1) {
        computerSchlaeger();
    } else {
        if (tasten.O) { s2_y = s2_y - sb; }
        if (tasten.L) { s2_y = s2_y + sb; }
    }
    // nicht aus dem Spielfeld fahren
    s1_y = Math.max(0, Math.min(spielfeld_y - s1gross_y, s1_y));
    s2_y = Math.max(0, Math.min(spielfeld_y - s2gross_y, s2_y));
}

// Prüft, ob der Ball einen Schläger berührt, und lässt ihn dann zurückfliegen
function pruefeSchlaeger() {
    var ball_mitte = ball_y + ballgross_y/2;

    // Schläger 1 (links)
    if (ballrichtung_x < 0 &&
        ball_x <= s1_x + s1gross_x && ball_x + ballgross_x >= s1_x &&
        ball_y + ballgross_y >= s1_y && ball_y <= s1_y + s1gross_y) {
        ball_x = s1_x + s1gross_x;
        ballrichtung_x = 1;
        // Trefferstelle bestimmt den Winkel: Mitte = gerade, Rand = schräg
        ballrichtung_y = (ball_mitte - (s1_y + s1gross_y/2)) / (s1gross_y/2);
        ball_speed = Math.min(ball_max_speed, ball_speed + 0.5);
        ki_fehler = (Math.random() * 2 - 1) * 30;   // Computer zielt diesmal etwas daneben
    }

    // Schläger 2 (rechts): seine linke Kante liegt bei spielfeld_x - s2_x - s2gross_x
    var s2_links = spielfeld_x - s2_x - s2gross_x;
    if (ballrichtung_x > 0 &&
        ball_x + ballgross_x >= s2_links && ball_x <= s2_links + s2gross_x &&
        ball_y + ballgross_y >= s2_y && ball_y <= s2_y + s2gross_y) {
        ball_x = s2_links - ballgross_x;
        ballrichtung_x = -1;
        ballrichtung_y = (ball_mitte - (s2_y + s2gross_y/2)) / (s2gross_y/2);
        ball_speed = Math.min(ball_max_speed, ball_speed + 0.5);
    }
}

// Wie viele Punkte man zum Sieg braucht (hängt vom Modus ab)
function gewinnpunkteZiel() {
    if (modus == 1) {
        return gewinnpunkte_solo;
    }
    return gewinnpunkte_zwei;
}

// Ergebnis im Modus "1 Spieler": Siegpunkte aus Zeit und Differenz berechnen und als Text zurückgeben
function ergebnisSolo(nummer) {
    var stand = punkte1 + ":" + punkte2;
    if (nummer == 2) {
        endpunkte = 0;                  // der Computer hat gewonnen: keine Punkte
        return t("pp_verloren_solo").replace("{stand}", stand);
    }
    var sekunden = Math.round((new Date().getTime() - startzeit) / 1000);
    var differenz = punkte1 - punkte2;
    var zeitbonus = Math.max(0, zeit_ziel - sekunden) * punkte_pro_sekunde;
    endpunkte = punkte_sieg + differenz * punkte_pro_differenz + zeitbonus;
    return t("pp_ergebnis_solo")
        .replace("{stand}", stand)
        .replace("{sekunden}", sekunden)
        .replace("{differenz}", differenz)
        .replace("{punkte}", endpunkte);
}

// Ein Punkt für einen Spieler (nummer = 1 oder 2)
function punkt(nummer) {
    clearInterval(timer);
    clearTimeout(pause);
    laeuft = false;
    if (nummer == 1) {
        punkte1 = punkte1 + 1;
        $("#punkte1").text(punkte1);
    } else {
        punkte2 = punkte2 + 1;
        $("#punkte2").text(punkte2);
    }

    if (punkte1 >= gewinnpunkteZiel() || punkte2 >= gewinnpunkteZiel()) {
        spielende = true;
        if (modus == 1) {
            zeigeMeldung(ergebnisSolo(nummer));
        } else {
            zeigeMeldung(t("pp_gewinnt" + nummer));
        }
        $("#play").html(t("pp_nochmal"));
        return;
    }

    // Kurze Pause, dann geht es weiter. Angestoßen wird zum Spieler, der den Punkt verloren hat.
    ballAnstoss(nummer == 1 ? 1 : -1);
    zeichne();
    pause = setTimeout(starteSchleife, 800);
}

// Ein Schritt des Spiels (läuft alle 16 Millisekunden, also ca. 60 mal pro Sekunde)
function schritt() {
    bewegeSchlaeger();

    ball_x = ball_x + ballrichtung_x * ball_speed;
    ball_y = ball_y + ballrichtung_y * ball_speed;

    // oben und unten abprallen
    if (ball_y <= 0) {
        ball_y = 0;
        ballrichtung_y = Math.abs(ballrichtung_y);
    }
    if (ball_y >= spielfeld_y - ballgross_y) {
        ball_y = spielfeld_y - ballgross_y;
        ballrichtung_y = -Math.abs(ballrichtung_y);
    }

    pruefeSchlaeger();

    // Tor: Ball ist links oder rechts aus dem Spielfeld
    if (ball_x + ballgross_x < 0) {
        punkt(2);
    } else if (ball_x > spielfeld_x) {
        punkt(1);
    }

    zeichne();
}

function starteSchleife() {
    clearInterval(timer);       // nie zwei Schleifen gleichzeitig
    clearTimeout(pause);        // und keine Pause, die danach noch einmal startet
    laeuft = true;
    timer = setInterval(schritt, 16);
}

// Beschriftungen und Knöpfe passend zum Modus (ruft die Übersetzung aus sprache.js neu auf)
function aktualisiereBeschriftung() {
    var solo = (modus == 1);
    $(".game-header .score").attr("data-i18n-text", solo ? "spieler1_solo" : "spieler1_label");
    $(".game-header .highscore").attr("data-i18n-text", solo ? "spieler2_solo" : "spieler2_label");
    $(".game-footer span").eq(0).attr("data-i18n", solo ? "pp_footer1_solo" : "pp_footer1");
    $(".game-footer span").eq(1).attr("data-i18n", solo ? "pp_footer2_solo" : "pp_footer2");
    $("#modus1").toggleClass("aktiv", solo).attr("aria-pressed", solo);
    $("#modus2").toggleClass("aktiv", !solo).attr("aria-pressed", !solo);
    setSprache(aktuelleSprache);
}

// Modus wechseln: das laufende Spiel wird dabei zurückgesetzt
function setzeModus(neu) {
    if (modus == neu) {
        return;
    }
    modus = neu;
    zuruecksetzen();
    aktualisiereBeschriftung();
}

// Alles auf Anfang
function zuruecksetzen() {
    clearInterval(timer);
    clearTimeout(pause);        // sonst startet das Spiel nach dem Zurücksetzen von selbst
    laeuft = false;
    spielende = false;
    startzeit = 0;
    endpunkte = 0;
    punkte1 = 0;
    punkte2 = 0;
    $("#punkte1").text(0);
    $("#punkte2").text(0);
    s1_y = spielfeld_y/2 - s1gross_y/2;
    s2_y = spielfeld_y/2 - s2gross_y/2;
    ballAnstoss(Math.random() < 0.5 ? 1 : -1);
    zeigeMeldung("");
    $("#play").html(t("spiel_starten"));
    zeichne();
}

// Wenn Seite geladen ist
$(document).ready(function() {

    $("#spielfeld").css("width", spielfeld_x + "px").css("height", spielfeld_y + "px");
    $("#ball").css("width", ballgross_x + "px").css("height", ballgross_y + "px");
    $("#s1").css("width", s1gross_x + "px").css("height", s1gross_y + "px");
    $("#s2").css("width", s2gross_x + "px").css("height", s2gross_y + "px");
    zeichne();

    // Taste gedrückt / losgelassen: nur merken, bewegt wird in schritt()
    $(document).keydown(function(event) {
        var key = event.key.toUpperCase();
        if (key in tasten) {
            tasten[key] = true;
            if (key == "ARROWUP" || key == "ARROWDOWN") {
                if (modus == 1) {
                    event.preventDefault();   // sonst scrollt die Seite beim Spielen
                }
            }
        }
    });
    $(document).keyup(function(event) {
        var key = event.key.toUpperCase();
        if (key in tasten) {
            tasten[key] = false;
        }
    });

    $("#play").click(function() {
        $(this).blur();                 // damit Enter/Leertaste den Knopf nicht noch einmal auslöst
        if (laeuft) {
            return;
        }
        if (spielende) {
            zuruecksetzen();            // nach einem Sieg: neues Spiel mit 0:0
        }
        zeigeMeldung("");
        if (startzeit == 0) {
            startzeit = new Date().getTime();   // Zeit läuft ab dem ersten Start, nicht neu nach jeder Pause
        }
        starteSchleife();
    });

    $("#reset").click(function() {
        $(this).blur();
        zuruecksetzen();
    });

    $("#modus1").click(function() {
        $(this).blur();
        setzeModus(1);
    });
    $("#modus2").click(function() {
        $(this).blur();
        setzeModus(2);
    });
})	// end of document.ready