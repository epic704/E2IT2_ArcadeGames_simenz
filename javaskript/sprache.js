// Alle Texte, die �bersetzt werden sollen. Der Schl�ssel steht im HTML bei data-i18n="..."
var texte = {
    de: {
        nav_games:     "Games",
        nav_highscore: "Highscore",
        nav_kontakt:   "Kontakt",
        sprache_label: "Sprache auswahl",
        footer:        "&copy; 2026 ArcadeGames"
    },
    en: {
        nav_games:     "Games",
        nav_highscore: "Highscore",
        nav_kontakt:   "Contact",
        sprache_label: "Choose language",
        footer:        "&copy; 2026 ArcadeGames"
    }
};

// Setzt alle Texte auf der Seite in die gew�hlte Sprache
function setSprache(sprache) {
    $("[data-i18n]").each(function () {
        var schluessel = $(this).attr("data-i18n");
        if (texte[sprache] && texte[sprache][schluessel] !== undefined) {
            $(this).html(texte[sprache][schluessel]);
        }
    });
    $("html").attr("lang", sprache);   // sagt dem Browser die Sprache der Seite
    $("#sprache").val(sprache);        // Auswahlfeld passend einstellen
    try { localStorage.setItem("sprache", sprache); } catch (e) {}   // f�r die n�chste Seite merken
}

$(document).ready(function () {
    var sprache = "de";
    try { sprache = localStorage.getItem("sprache") || "de"; } catch (e) {}
    setSprache(sprache);

    $("#sprache").change(function () {
        setSprache($(this).val());
    });
});