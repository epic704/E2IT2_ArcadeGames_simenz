// Sprachumschaltung (Deutsch / English) für alle Seiten.
//
// So funktioniert es:
//  1. Im HTML steht an jedem Text, der übersetzt werden soll, ein Schlüssel:
//       <a href="./kontakt.html" data-i18n="nav_kontakt">Kontakt</a>
//     Bei einer Beschriftung vor einer Zahl (z. B. "LEBEN: <span>3</span>") steht
//     stattdessen data-i18n-text. Dann wird nur der Text vor dem <span> ersetzt.
//  2. In der Tabelle "texte" steht zu jedem Schlüssel der deutsche und der englische Text.
//  3. setSprache() geht alle Elemente mit data-i18n durch und setzt den passenden Text ein.
//  4. Die Wahl wird im Browser gespeichert (localStorage) und gilt auf allen Seiten.
//
// Neuen Text übersetzen: data-i18n="mein_schluessel" ans Element schreiben und
// den Schlüssel unten bei "de" und bei "en" eintragen.

var texte = {
    de: {
        // Überall
        zurueck_haupt: "Zurück zur Haupt Seite",
        sprache_label: "Sprache auswahl",
        nav_kontakt: "Kontakt",
        spielstand: "Spielstand",
        spielfeld: "Spielfeld",
        spielanleitung: "Spielanleitung",
        ziel: "Ziel",
        steuerung: "Steuerung",
        regeln: "Regeln",
        tipp: "Tipp",
        anleitung_demo: "Diese Seite zeigt zurzeit nur das Spielfeld als Vorschau. Die Steuerung ist noch nicht aktiv. So wird das Spiel später gespielt:",
        pfeiltasten: "[PFEILTASTEN]",
        zurueck_arcade: "Zurück zu ArcadeGames",
        spiel_starten: "Spiel starten",
        nav_games: "Games",
        nav_highscore: "Highscore",
        nav_startseite: "Startseite",
        nav_ueber: "Über das Projekt",
        nav_login: "Login",
        ue_title: "Über das Projekt | ArcadeGames",
        ue_h1: "Über das Projekt",
        ue_h2: "Worum geht's?",
        ue_intro: "ArcadeGames ist eine Webseite mit klassischen Arcade-Spielen im Retro-Neon-Look. Sie ist mein Schulprojekt im 2. Ausbildungsjahr als Fachinformatiker für Systemintegration (Kurs Webtechnik). Alle Spiele laufen direkt im Browser, ohne Download und ohne Anmeldung.",
        ue_kann: "Was kann die Seite?",
        ue_k1: "Zwei Spiele zum Spielen: Shooter und Ping-Pong (zu zweit oder allein gegen den Computer).",
        ue_k2: "Zu jedem Spiel gibt es eine Anleitung mit Ziel, Steuerung, Regeln und Tipp.",
        ue_k3: "Die ganze Seite gibt es auf Deutsch und auf Englisch. Die Wahl bleibt gespeichert.",
        ue_k4: "Ein Kontaktformular, eine Login-Oberfläche und eine eigene 404-Seite.",
        ue_k5: "Die Seite passt sich an die Bildschirmgröße an und lässt sich mit der Tastatur bedienen.",
        ue_stand: "Stand der Spiele",
        ue_spielbar: "Spielbar",
        ue_vorschau: "Vorschau",
        ue_stand_p: "„Vorschau“ heißt: Das Spielfeld ist schon gebaut, die Steuerung folgt noch.",
        ue_technik: "Technik dahinter",
        ue_t_html: "Gegliederte Seiten mit header, nav, main, aside und footer, Tabellen, Formulare mit Beschriftungen.",
        ue_t_css: "Grid und Flexbox für das Layout, Media Queries für das Handy, eine gemeinsame Datei für alle Seiten und je eine kleine Datei pro Spiel.",
        ue_t_js: "jQuery für die Spiele (Spielschleife, Tastatur, Punkte) und für die Sprachumschaltung. Der Computer-Gegner bei Ping-Pong folgt dem Ball mit begrenzter Geschwindigkeit.",
        ue_wer: "Wer steckt dahinter?",
        ue_wer_p: "Gemacht von [Dein Name] als Schulprojekt im Kurs Webtechnik. Der Quellcode liegt auf GitHub und wächst Stück für Stück.",
        ue_idee: "Fehler gefunden oder eine Idee?",
        ue_kontakt: "Schreib mir über die Kontakt-Seite.",

        // Startseite
        willkommen_1: "Herzlich",
        willkommen_2: "Willkommen zu",
        index_p1: "Willkommen bei ArcadeGames! Hier erwartet dich eine Sammlung klassischer Arcade-Spiele im Retro-Neon-Look: von Ping-Pong und Tetris bis zu Snake und einem Shooter. Alle Spiele laufen direkt im Browser, ohne Download und ohne Anmeldung.",
        index_p2: "So geht's: Wähle unten bei „Games“ ein Spiel aus. Auf jeder Spielseite findest du eine kurze Anleitung mit der Steuerung. Danach sammelst du Punkte und kannst dich in der Highscore-Liste mit den besten Ergebnissen vergleichen.",
        index_p3: "Die Sammlung wächst: Einige Spiele sind schon spielbar, andere kommen nach und nach dazu. Fragen oder Ideen? Schreib uns über die Kontakt-Seite.",
        tabelle_spiel: "Spiel",
        tabelle_punkte: "Punkte",
        aktionspiel: "Aktionspiel",

        // Pac-Man
        pac_ziel: "Sammle alle Punkte im Labyrinth ein, ohne von den Gegnern erwischt zu werden.",
        pac_steuerung: "Roboter durch das Labyrinth steuern",
        pac_r1: "Du steuerst den grünen Roboter. Jeder eingesammelte Punkt erhöht deinen Score.",
        pac_r2: "Die zackigen Gegner jagen dich. Berührst du einen, verlierst du ein Leben. Du hast 3 Leben (oben bei <strong>LEBEN</strong>).",
        pac_r3: "Die pinken Power-Kristalle in den Ecken sind Bonus-Gegenstände.",
        pac_r4: "Hast du alle Punkte eingesammelt, hast du das Level geschafft.",
        pac_tipp: "Die Wände sind Neon-Linien. Nutze die Gänge außen herum, um den Gegnern auszuweichen.",
        leben_label: "LEBEN:",

        // Ping-Pong
        pp_status: "Hinweis: In dieser Version bewegen sich die Schläger schon. Ball, Punktezählung und der Knopf „Spiel starten“ sind noch in Arbeit. Die Regeln unten beschreiben das fertige Spiel.",
        pp_zuruecksetzen: "Zurücksetzen",
        pp_gewinnt1: "Spieler 1 hat gewonnen!",
        pp_gewinnt2: "Spieler 2 hat gewonnen!",
        pp_nochmal: "Nochmal spielen",
        pp_modus1: "1 Spieler",
        pp_modus2: "2 Spieler",
        spieler1_solo: "DU:",
        spieler2_solo: "COMPUTER:",
        pp_footer1_solo: "[W/S ODER ↑/↓] DU",
        pp_footer2_solo: "COMPUTER",
        pp_gewinnt1_solo: "Du hast gewonnen!",
        pp_gewinnt2_solo: "Der Computer hat gewonnen!",
        pp_r6: "Im Modus <strong>1 Spieler</strong> spielst du allein gegen den Computer. Du steuerst den linken Schläger mit W/S oder mit den Pfeiltasten ↑/↓.",
        pp_footer1: "[W/S] SPIELER 1",
        pp_footer2: "[O/L] SPIELER 2",
        pp_ziel: "Spiele den Ball so, dass dein Gegner ihn nicht mehr erreicht. Wer zuerst die meisten Punkte hat, gewinnt.",
        pp_s1: "Spieler 1 (links, pink): Schläger nach oben / unten",
        pp_s2: "Spieler 2 (rechts, türkis): Schläger nach oben / unten",
        pp_r1: "Zwei Spieler sitzen an einer Tastatur. Spieler 1 steuert den linken, Spieler 2 den rechten Schläger.",
        pp_r2: "Klicke auf <strong>Spiel starten</strong>. Der Ball fliegt los.",
        pp_r3: "Triff den Ball mit deinem Schläger, damit er zurückfliegt.",
        pp_r4: "Fliegt der Ball an deinem Schläger vorbei, bekommt dein Gegner einen Punkt. Der Punktestand steht oben.",
        pp_r5: "Mit <strong>Zurücksetzen</strong> beginnt das Spiel von vorn.",
        pp_r6: "Im Modus <strong>1 Spieler</strong> spielst du allein gegen den Computer. Du steuerst den linken Schläger mit W/S oder mit den Pfeiltasten ↑/↓. Wer zuerst 10 Punkte hat, gewinnt. Gewinnst du, bekommst du Punkte: Je schneller du gewinnst und je größer dein Vorsprung ist, desto mehr.",
        pp_ergebnis_solo: "Du hast gewonnen! {stand}<br>Zeit: {sekunden} s · Differenz: {differenz} · Punkte: {punkte}",
        pp_verloren_solo: "Der Computer hat gewonnen! {stand}<br>Diesmal gibt es keine Punkte.",
        pp_tipp: "Bewege den Schläger schon früh in die Richtung, in die der Ball fliegt. Wer zu spät reagiert, verliert den Punkt.",
        spieler1_label: "SPIELER 1:",
        spieler2_label: "SPIELER 2:",

        // Shooter
        sh_status: "Drücke auf \"Spiel starten\"",
        sh_footer1: "[MAUS: ZIEL ANKLICKEN]",
        sh_footer2: "DANEBEN = -LEBEN",
        sh_ziel: "Triff so viele Sternzerstörer wie möglich, bevor dein Leben aufgebraucht ist. Je schneller du triffst, desto mehr Punkte bekommst du.",
        sh_s1: "Maus: Klick auf das Ziel",
        sh_s1b: "Treffer. Das nächste Ziel erscheint sofort.",
        sh_s2: "Maus: Klick daneben",
        sh_s2b: "Fehlklick. Er kostet Leben.",
        sh_r1: "Klicke auf <strong>Spiel starten</strong>. Du hast 100 Leben.",
        sh_r2: "Das Ziel springt alle 2 Sekunden an eine neue Stelle. Klicke es an, bevor es springt.",
        sh_r3: "Jeder Fehlklick kostet 5 Leben. Ab 5 Treffern kostet er 15 Leben.",
        sh_r4: "Jeder Treffer gibt 100 Punkte. Triffst du in unter 1 Sekunde, kommt ein Zeitbonus von bis zu 500 Punkten dazu.",
        sh_r5: "Ist dein Leben aufgebraucht, klicke noch einmal auf das Spielfeld. Dann erscheint dein Ergebnis, und du kannst mit „Erneut Spielen“ neu starten.",
        sh_tipp: "Klicke nicht wild herum. Ein ruhiger Blick aufs Ziel bringt mehr Punkte als schnelles Klicken, weil jeder Fehlklick Leben kostet.",

        // Snake
        sn_ziel: "Friss so viel Futter (pinker Punkt) wie möglich. Mit jedem Futter wird die Schlange länger und du bekommst Punkte.",
        sn_steuerung: "Schlange nach oben, unten, links oder rechts lenken",
        sn_r1: "Die Schlange bewegt sich von allein weiter. Du bestimmst nur die Richtung.",
        sn_r2: "Fahre mit dem hellen Kopf auf das Futter. Die Schlange wächst, und dein Score steigt.",
        sn_r3: "Das Spiel ist vorbei, wenn die Schlange an die Wand oder in sich selbst fährt.",
        sn_r4: "Dein bester Wert steht oben bei <strong>BEST</strong>.",
        sn_tipp: "Plane deinen Weg im Voraus. Je länger die Schlange wird, desto weniger Platz hast du zum Wenden.",

        // Tetris
        te_ziel: "Setze die fallenden Steine so zusammen, dass ganze Reihen ohne Lücke entstehen. Volle Reihen verschwinden und geben Punkte.",
        te_s1: "Stein nach links oder rechts schieben",
        te_s2: "Stein drehen",
        te_s3: "Stein schneller fallen lassen",
        te_r1: "Immer ein Stein fällt von oben in das Spielfeld (10 Spalten, 20 Reihen).",
        te_r2: "Schiebe und drehe ihn, bevor er unten oder auf einem anderen Stein landet.",
        te_r3: "Ist eine Reihe ohne Lücke voll, verschwindet sie, und die Steine darüber rutschen nach.",
        te_r4: "Das Spiel ist vorbei, wenn die Steine bis ganz nach oben reichen.",
        te_tipp: "Lass keine Löcher unter den Steinen. Eine glatte Fläche macht es leichter, volle Reihen zu bauen.",

        // Space Invaders
        si_footer: "[PFEILTASTEN + LEERTASTE]",
        si_ziel: "Schieße alle Aliens ab, bevor sie den unteren Rand erreichen. Je mehr du abschießt, desto höher ist dein Score.",
        si_s1: "Kanone nach links oder rechts bewegen",
        si_s2: "Schuss abfeuern",
        si_leertaste: "Leertaste",
        si_r1: "Die Aliens marschieren in Reihen von oben nach unten und schießen auf dich.",
        si_r2: "Die grünen Bunker schützen dich. Sie halten aber nicht ewig, jeder Treffer beschädigt sie.",
        si_r3: "Wirst du getroffen, verlierst du ein Leben. Du hast 3 Leben (unten links).",
        si_r4: "Das rote UFO oben fliegt gelegentlich durch das Bild. Triffst du es, gibt es extra Punkte.",
        si_r5: "Das Spiel ist vorbei, wenn du keine Leben mehr hast oder die Aliens unten ankommen.",
        si_tipp: "Schieße zuerst die unteren Reihen ab. Sie sind dir am nächsten und treffen dich am schnellsten.",

        // Kontakt
        ko_title: "Kontakt | ArcadeGames",
        ko_h2: "Schreib uns",
        ko_intro: "Du hast eine Frage zu einem Spiel, einen Fehler gefunden oder eine Idee für ein neues Spiel? Schreib uns eine Nachricht.",
        ko_senden: "Nachricht senden",
        ko_email: "E-Mail-Adresse",
        ko_thema: "Worum geht es?",
        ko_o1: "Frage zu einem Spiel",
        ko_o2: "Fehler melden",
        ko_o3: "Idee oder Feedback",
        ko_o4: "Sonstiges",
        ko_nachricht: "Nachricht",
        ko_zustimmung: "Ich bin damit einverstanden, dass meine Angaben zur Beantwortung meiner Nachricht verwendet werden.",
        ko_info: "Gut zu wissen",
        ko_info_p: "ArcadeGames ist ein Schulprojekt (Kurs E2IT2). Alle Spiele laufen direkt im Browser.",
        ko_zuerst: "Zuerst nachschauen",
        ko_viele: "Viele Fragen beantwortet schon die Spielanleitung:",
        ko_fehlerp: "Nenne bitte das Spiel, deinen Browser (z. B. Chrome oder Firefox) und was du gemacht hast, bevor der Fehler kam.",

        // Login
        lo_bereich: "Anmeldebereich",
        lo_schoen: "Schön dass du da bist!",
        lo_passwort: "Passwort",
        lo_einloggen: "Einloggen",
        lo_konto: "Konto erstellen",
        lo_konto_p: "ArcadeGames-Account erstellen",
        lo_spielername: "Spielername",
        lo_wiederholen: "Passwort wiederholen"
    },

    en: {
        // Überall
        zurueck_haupt: "Back to home page",
        sprache_label: "Choose language",
        nav_kontakt: "Contact",
        spielstand: "Game status",
        spielfeld: "Playfield",
        spielanleitung: "How to play",
        ziel: "Goal",
        steuerung: "Controls",
        regeln: "Rules",
        tipp: "Tip",
        anleitung_demo: "At the moment this page only shows the playing field as a preview. The controls are not active yet. This is how the game will be played later:",
        pfeiltasten: "[ARROW KEYS]",
        zurueck_arcade: "Back to ArcadeGames",
        spiel_starten: "Start game",
        nav_games: "Games",
        nav_highscore: "Highscore",
        nav_startseite: "Home",
        nav_ueber: "About the project",
        nav_login: "Login",
        ue_title: "About the project | ArcadeGames",
        ue_h1: "About the project",
        ue_h2: "What is it about?",
        ue_intro: "ArcadeGames is a website with classic arcade games in a retro neon look. It is my school project in the 2nd year of my training as an IT specialist for system integration (web technology course). All games run directly in the browser, with no download and no sign-up.",
        ue_kann: "What can the site do?",
        ue_k1: "Two games you can play: Shooter and Ping-Pong (with two players or alone against the computer).",
        ue_k2: "Every game has a guide with goal, controls, rules and a tip.",
        ue_k3: "The whole site is available in German and English. Your choice is remembered.",
        ue_k4: "A contact form, a login screen and its own 404 page.",
        ue_k5: "The site adapts to the screen size and can be used with the keyboard.",
        ue_stand: "State of the games",
        ue_spielbar: "Playable",
        ue_vorschau: "Preview",
        ue_stand_p: "\"Preview\" means: the playfield is built, the controls are still to come.",
        ue_technik: "Technology behind it",
        ue_t_html: "Structured pages with header, nav, main, aside and footer, tables, and forms with labels.",
        ue_t_css: "Grid and Flexbox for the layout, media queries for phones, one shared file for all pages and a small file for each game.",
        ue_t_js: "jQuery for the games (game loop, keyboard, points) and for switching the language. The computer opponent in Ping-Pong follows the ball at a limited speed.",
        ue_wer: "Who is behind it?",
        ue_wer_p: "Made by [Your name] as a school project in the web technology course. The source code is on GitHub and grows step by step.",
        ue_idee: "Found a bug or have an idea?",
        ue_kontakt: "Write to me via the contact page.",

        // Startseite
        willkommen_1: "A warm",
        willkommen_2: "welcome to",
        index_p1: "Welcome to ArcadeGames! A collection of classic arcade games in a retro neon look awaits you: from Ping-Pong and Tetris to Snake and a shooter. All games run right in your browser, with no download and no sign-up.",
        index_p2: "How it works: Choose a game below under “Games”. On every game page you will find a short guide with the controls. Then you collect points and can compare yourself with the best results in the highscore list.",
        index_p3: "The collection is growing: some games are already playable, others will be added little by little. Questions or ideas? Write to us via the contact page.",
        tabelle_spiel: "Game",
        tabelle_punkte: "Points",
        aktionspiel: "Action game",

        // Pac-Man
        pac_ziel: "Collect all the dots in the maze without being caught by the enemies.",
        pac_steuerung: "Steer the robot through the maze",
        pac_r1: "You control the green robot. Every dot you collect raises your score.",
        pac_r2: "The spiky enemies chase you. If you touch one, you lose a life. You have 3 lives (at the top under <strong>LIVES</strong>).",
        pac_r3: "The pink power crystals in the corners are bonus items.",
        pac_r4: "Once you have collected all the dots, you have completed the level.",
        pac_tipp: "The walls are neon lines. Use the corridors around the edge to dodge the enemies.",
        leben_label: "LIVES:",

        // Ping-Pong
        pp_status: "Note: In this version the paddles already move. The ball, scoring and the “Start game” button are still in progress. The rules below describe the finished game.",
        pp_zuruecksetzen: "Reset",
        pp_gewinnt1: "Player 1 wins!",
        pp_gewinnt2: "Player 2 wins!",
        pp_nochmal: "Play again",
        pp_modus1: "1 Player",
        pp_modus2: "2 Players",
        spieler1_solo: "YOU:",
        spieler2_solo: "COMPUTER:",
        pp_footer1_solo: "[W/S OR ↑/↓] YOU",
        pp_footer2_solo: "COMPUTER",
        pp_gewinnt1_solo: "You win!",
        pp_gewinnt2_solo: "The computer wins!",
        pp_r6: "In <strong>1 Player</strong> mode you play alone against the computer. You control the left paddle with W/S or with the arrow keys ↑/↓.",
        pp_footer1: "[W/S] PLAYER 1",
        pp_footer2: "[O/L] PLAYER 2",
        pp_ziel: "Play the ball so that your opponent can no longer reach it. Whoever first has the most points wins.",
        pp_s1: "Player 1 (left, pink): paddle up / down",
        pp_s2: "Player 2 (right, turquoise): paddle up / down",
        pp_r1: "Two players share one keyboard. Player 1 controls the left paddle, player 2 the right one.",
        pp_r2: "Click <strong>Start game</strong>. The ball flies off.",
        pp_r3: "Hit the ball with your paddle so that it flies back.",
        pp_r4: "If the ball flies past your paddle, your opponent gets a point. The score is shown at the top.",
        pp_r5: "With <strong>Reset</strong> the game starts over.",
        pp_r6: "In <strong>1 Player</strong> mode you play alone against the computer. You control the left paddle with W/S or with the arrow keys \u2191/\u2193. Whoever reaches 10 points first wins. If you win, you earn points: the faster you win and the bigger your lead, the more.",
        pp_ergebnis_solo: "You win! {stand}<br>Time: {sekunden} s � Difference: {differenz} � Points: {punkte}",
        pp_verloren_solo: "The computer wins! {stand}<br>No points this time.",
        pp_tipp: "Move your paddle early in the direction the ball is flying. Whoever reacts too late loses the point.",
        spieler1_label: "PLAYER 1:",
        spieler2_label: "PLAYER 2:",

        // Shooter
        sh_status: "Click “Start game”",
        sh_footer1: "[MOUSE: CLICK THE TARGET]",
        sh_footer2: "MISS = -LIFE",
        sh_ziel: "Hit as many star destroyers as you can before your life points run out. The faster you hit, the more points you get.",
        sh_s1: "Mouse: click on the target",
        sh_s1b: "Hit. The next target appears immediately.",
        sh_s2: "Mouse: click beside it",
        sh_s2b: "Miss. It costs life points.",
        sh_r1: "Click <strong>Start game</strong>. You have 100 life points.",
        sh_r2: "The target jumps to a new spot every 2 seconds. Click it before it jumps.",
        sh_r3: "Every miss costs 5 life points. After 5 hits it costs 15 life points.",
        sh_r4: "Every hit gives 100 points. If you hit in under 1 second, you get a time bonus of up to 500 points.",
        sh_r5: "When your life points are used up, click the playfield once more. Your result then appears, and you can restart with “Play again”.",
        sh_tipp: "Don't click wildly. A calm look at the target scores more than fast clicking, because every miss costs life points.",

        // Snake
        sn_ziel: "Eat as much food (pink dot) as possible. With every piece of food the snake grows longer and you earn points.",
        sn_steuerung: "Steer the snake up, down, left or right",
        sn_r1: "The snake keeps moving on its own. You only choose the direction.",
        sn_r2: "Move the bright head onto the food. The snake grows and your score goes up.",
        sn_r3: "The game is over when the snake runs into the wall or into itself.",
        sn_r4: "Your best score is shown at the top under <strong>BEST</strong>.",
        sn_tipp: "Plan your route ahead. The longer the snake gets, the less room you have to turn.",

        // Tetris
        te_ziel: "Fit the falling blocks together so that complete rows without gaps are formed. Full rows disappear and give points.",
        te_s1: "Move the block left or right",
        te_s2: "Rotate the block",
        te_s3: "Make the block fall faster",
        te_r1: "One block at a time falls from the top into the playfield (10 columns, 20 rows).",
        te_r2: "Move and rotate it before it lands at the bottom or on another block.",
        te_r3: "When a row is full without gaps, it disappears and the blocks above slide down.",
        te_r4: "The game is over when the blocks reach all the way to the top.",
        te_tipp: "Leave no holes under the blocks. A flat surface makes it easier to build full rows.",

        // Space Invaders
        si_footer: "[ARROW KEYS + SPACE BAR]",
        si_ziel: "Shoot down all the aliens before they reach the bottom edge. The more you shoot, the higher your score.",
        si_s1: "Move the cannon left or right",
        si_s2: "Fire a shot",
        si_leertaste: "Space bar",
        si_r1: "The aliens march in rows from top to bottom and shoot at you.",
        si_r2: "The green bunkers protect you. They do not last forever, though: every hit damages them.",
        si_r3: "If you are hit, you lose a life. You have 3 lives (bottom left).",
        si_r4: "The red UFO at the top occasionally flies across the screen. If you hit it, you get extra points.",
        si_r5: "The game is over when you have no lives left or the aliens reach the bottom.",
        si_tipp: "Shoot the bottom rows first. They are closest to you and hit you fastest.",

        // Kontakt
        ko_title: "Contact | ArcadeGames",
        ko_h2: "Write to us",
        ko_intro: "Do you have a question about a game, found a bug or have an idea for a new game? Send us a message.",
        ko_senden: "Send message",
        ko_email: "Email address",
        ko_thema: "What is it about?",
        ko_o1: "Question about a game",
        ko_o2: "Report a bug",
        ko_o3: "Idea or feedback",
        ko_o4: "Other",
        ko_nachricht: "Message",
        ko_zustimmung: "I agree that my details may be used to answer my message.",
        ko_info: "Good to know",
        ko_info_p: "ArcadeGames is a school project (course E2IT2). All games run directly in the browser.",
        ko_zuerst: "Check first",
        ko_viele: "Many questions are already answered by the game guide:",
        ko_fehlerp: "Please name the game, your browser (e.g. Chrome or Firefox) and what you did before the error occurred.",

        // Login
        lo_bereich: "Sign-in area",
        lo_schoen: "Nice to see you!",
        lo_passwort: "Password",
        lo_einloggen: "Log in",
        lo_konto: "Create account",
        lo_konto_p: "Create an ArcadeGames account",
        lo_spielername: "Player name",
        lo_wiederholen: "Repeat password"
    }
};

var aktuelleSprache = "de";

// Gibt den Text zu einem Schlüssel in der aktuellen Sprache zurück (für andere Skripte).
function t(schluessel) {
    var tabelle = texte[aktuelleSprache] || texte.de;
    return tabelle[schluessel] !== undefined ? tabelle[schluessel] : schluessel;
}

// Setzt alle Texte auf der Seite in die gewählte Sprache.
function setSprache(sprache) {
    if (!texte[sprache]) {
        sprache = "de";
    }
    aktuelleSprache = sprache;

    // Ganze Elemente austauschen (auch Text mit <strong>, <kbd> usw.)
    $("[data-i18n]").each(function () {
        var schluessel = $(this).attr("data-i18n");
        if (texte[sprache][schluessel] !== undefined) {
            $(this).html(texte[sprache][schluessel]);
        }
    });

    // Nur den Text vor einem <span> austauschen, die Zahl im <span> bleibt unberührt
    $("[data-i18n-text]").each(function () {
        var schluessel = $(this).attr("data-i18n-text");
        var textKnoten = $(this).contents().filter(function () {
            return this.nodeType === 3;   // 3 = Text
        }).first()[0];
        if (textKnoten && texte[sprache][schluessel] !== undefined) {
            var alterText = textKnoten.nodeValue;
            var vorne = alterText.match(/^\s*/)[0];
            var hinten = alterText.match(/\s*$/)[0];
            textKnoten.nodeValue = vorne + texte[sprache][schluessel] + hinten;
        }
    });

    $("html").attr("lang", sprache);   // sagt dem Browser die Sprache der Seite
    $("#sprache").val(sprache);        // Auswahlfeld passend einstellen
    try { localStorage.setItem("sprache", sprache); } catch (e) {}   // für die nächste Seite merken
}

$(document).ready(function () {
    var sprache = "de";
    try { sprache = localStorage.getItem("sprache") || "de"; } catch (e) {}
    setSprache(sprache);

    $("#sprache").change(function () {
        setSprache($(this).val());
    });
});
