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
var gewinnpunkte = 5;                       // Wer zuerst so viele Punkte hat, gewinnt

// ===== Spielzustand =====
var timer;                                  // die Spielschleife (setInterval)
var pause;                                  // die kurze Pause nach einem Punkt (setTimeout)
var laeuft = false;                         // true, solange der Ball fliegt
var spielende = false;                      // true, wenn jemand gewonnen hat
var tasten = { W: false, S: false, O: false, L: false };   // welche Tasten gerade gedrückt sind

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
}

// Meldung unter den Knöpfen (leer = nichts anzeigen)
function zeigeMeldung(text) {
    $("#meldung").html(text);
}

// Schläger bewegen, solange die Taste gedrückt ist (so können beide Spieler gleichzeitig fahren)
function bewegeSchlaeger() {
    if (tasten.W) { s1_y = s1_y - sb; }
    if (tasten.S) { s1_y = s1_y + sb; }
    if (tasten.O) { s2_y = s2_y - sb; }
    if (tasten.L) { s2_y = s2_y + sb; }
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

    if (punkte1 >= gewinnpunkte || punkte2 >= gewinnpunkte) {
        spielende = true;
        zeigeMeldung(t("pp_gewinnt" + nummer));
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

// Alles auf Anfang
function zuruecksetzen() {
    clearInterval(timer);
    clearTimeout(pause);        // sonst startet das Spiel nach dem Zurücksetzen von selbst
    laeuft = false;
    spielende = false;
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
        starteSchleife();
    });

    $("#reset").click(function() {
        $(this).blur();
        zuruecksetzen();
    });
})	// end of document.ready