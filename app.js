"use strict";

/* =========================================================
   Konfiguration
   Hier die vier CSV-Links aus Google Sheets eintragen.
   Leere Links bedeuten: eingebaute Ligadaten werden angezeigt.
   ========================================================= */
const CONFIG = {
  teamsUrl: "",
  matchesUrl: "",
  playersUrl: "",
  settingsUrl: "",
  useDemoIfEmpty: true,
  autoRefreshMinutes: 5
};

const DEFAULT_SETTINGS = {
  league_name: "TVE Fall League",
  season: "2026/27",
  modus_1: "5vs5",
  modus_2: "35 Minuten pro Spiel",
  stallcount: "8",
  timeouts: "2 Timeouts pro Team à 1 min",
  cap_mode: "Cap One",
  start_time: "20:00",
  spiel_1_start: "20:45",
  spiel_1_ende: "21:20",
  spiel_2_start: "21:30",
  spiel_2_ende: "22:05",
  format_note: "Vorrunde: 7 Spieltage, 8 Teams auf 4 Feldern, 2 Spiele pro Team und Montag. Playoffs: Viertelfinale 1–8, 4–5, 2–7 und 3–6, danach Halbfinale, Finale und Platzierungsspiele. Alle Plätze von 1 bis 8 werden ausgespielt."
};

const LEAGUE_TEAMS = [
  { team_id: "TU", name: "Tuatara", short: "TU", color: "#0ea5e9" },
  { team_id: "AL", name: "Albatros", short: "AL", color: "#64748b" },
  { team_id: "WI", name: "Wisent", short: "WI", color: "#92400e" },
  { team_id: "BI", name: "Bison", short: "BI", color: "#7c2d12" },
  { team_id: "GI", name: "Giraffe", short: "GI", color: "#f59e0b" },
  { team_id: "WB", name: "Wasserbüffel", short: "WB", color: "#334155" },
  { team_id: "AB", name: "Ameisenbär", short: "AB", color: "#dc2626" },
  { team_id: "KA", name: "Känguru", short: "KA", color: "#16a34a" }
];

const LEAGUE_MATCHES = [
{ match_id: "R01G1", round: 1, game_no: 1, home_team_id: "KA", away_team_id: "TU", home_score: 6, away_score: 8, status: "finished" },
  { match_id: "R01G2", round: 1, game_no: 2, home_team_id: "AL", away_team_id: "AB", home_score: 4, away_score: 7, status: "finished" },
  { match_id: "R01G3", round: 1, game_no: 3, home_team_id: "WI", away_team_id: "WB", home_score: 11, away_score: 3, status: "finished" },
  { match_id: "R01G4", round: 1, game_no: 4, home_team_id: "BI", away_team_id: "GI", home_score: 9, away_score: 8, status: "finished" },
  { match_id: "R01G5", round: 1, game_no: 5, home_team_id: "TU", away_team_id: "AB", home_score: 4, away_score: 8, status: "finished" },
  { match_id: "R01G6", round: 1, game_no: 6, home_team_id: "KA", away_team_id: "WB", home_score: 7, away_score: 9, status: "finished" },
  { match_id: "R01G7", round: 1, game_no: 7, home_team_id: "AL", away_team_id: "GI", home_score: 7, away_score: 5, status: "finished" },
  { match_id: "R01G8", round: 1, game_no: 8, home_team_id: "WI", away_team_id: "BI", home_score: 9, away_score: 3, status: "finished" },
  { match_id: "R02G1", round: 2, game_no: 1, home_team_id: "WB", away_team_id: "TU", home_score: 11, away_score: 6, status: "finished" },
  { match_id: "R02G2", round: 2, game_no: 2, home_team_id: "AB", away_team_id: "GI", home_score: 4, away_score: 7, status: "finished" },
  { match_id: "R02G3", round: 2, game_no: 3, home_team_id: "KA", away_team_id: "BI", home_score: 7, away_score: 8, status: "finished" },
  { match_id: "R02G4", round: 2, game_no: 4, home_team_id: "AL", away_team_id: "WI", home_score: 7, away_score: 10, status: "finished" },
  { match_id: "R02G5", round: 2, game_no: 5, home_team_id: "TU", away_team_id: "GI", home_score: 11, away_score: 9, status: "finished" },
  { match_id: "R02G6", round: 2, game_no: 6, home_team_id: "WB", away_team_id: "BI", home_score: 9, away_score: 6, status: "finished" },
  { match_id: "R02G7", round: 2, game_no: 7, home_team_id: "AB", away_team_id: "WI", home_score: 6, away_score: 11, status: "finished" },
  { match_id: "R02G8", round: 2, game_no: 8, home_team_id: "KA", away_team_id: "AL", home_score: 7, away_score: 10, status: "finished" },
  { match_id: "R03G1", round: 3, game_no: 1, home_team_id: "BI", away_team_id: "TU", home_score: 10, away_score: 11, status: "finished" },
  { match_id: "R03G2", round: 3, game_no: 2, home_team_id: "GI", away_team_id: "WI", home_score: 7, away_score: 9, status: "finished" },
  { match_id: "R03G3", round: 3, game_no: 3, home_team_id: "WB", away_team_id: "AL", home_score: 12, away_score: 5, status: "finished" },
  { match_id: "R03G4", round: 3, game_no: 4, home_team_id: "AB", away_team_id: "KA", home_score: 10, away_score: 6, status: "finished" },
  { match_id: "R03G5", round: 3, game_no: 5, home_team_id: "TU", away_team_id: "WI", home_score: 8, away_score: 7, status: "finished" },
  { match_id: "R03G6", round: 3, game_no: 6, home_team_id: "BI", away_team_id: "AL", home_score: 7, away_score: 6, status: "finished" },
  { match_id: "R03G7", round: 3, game_no: 7, home_team_id: "GI", away_team_id: "KA", home_score: 7, away_score: 10, status: "finished" },
  { match_id: "R03G8", round: 3, game_no: 8, home_team_id: "WB", away_team_id: "AB", home_score: 9, away_score: 7, status: "finished" },
  { match_id: "R04G1", round: 4, game_no: 1, home_team_id: "AL", away_team_id: "TU", home_score: 9, away_score: 12, status: "finished" },
  { match_id: "R04G2", round: 4, game_no: 2, home_team_id: "WI", away_team_id: "KA", home_score: 7, away_score: 8, status: "finished" },
  { match_id: "R04G3", round: 4, game_no: 3, home_team_id: "BI", away_team_id: "AB", home_score: 7, away_score: 13, status: "finished" },
  { match_id: "R04G4", round: 4, game_no: 4, home_team_id: "GI", away_team_id: "WB", home_score: 7, away_score: 13, status: "finished" },
  { match_id: "R04G5", round: 4, game_no: 5, home_team_id: "TU", away_team_id: "KA", home_score: 11, away_score: 9, status: "finished" },
  { match_id: "R04G6", round: 4, game_no: 6, home_team_id: "AB", away_team_id: "AL", home_score: 10, away_score: 5, status: "finished" },
  { match_id: "R04G7", round: 4, game_no: 7, home_team_id: "WB", away_team_id: "WI", home_score: 6, away_score: 8, status: "finished" },
  { match_id: "R04G8", round: 4, game_no: 8, home_team_id: "GI", away_team_id: "BI", home_score: 9, away_score: 8, status: "finished" },
  { match_id: "R05G1", round: 5, game_no: 1, home_team_id: "AB", away_team_id: "TU", home_score: 9, away_score: 6, status: "finished" },
  { match_id: "R05G2", round: 5, game_no: 2, home_team_id: "WB", away_team_id: "KA", home_score: 10, away_score: 9, status: "finished" },
  { match_id: "R05G3", round: 5, game_no: 3, home_team_id: "GI", away_team_id: "AL", home_score: 3, away_score: 13, status: "finished" },
  { match_id: "R05G4", round: 5, game_no: 4, home_team_id: "BI", away_team_id: "WI", home_score: 6, away_score: 10, status: "finished" },
  { match_id: "R05G5", round: 5, game_no: 5, home_team_id: "TU", away_team_id: "WB", home_score: 11, away_score: 8, status: "finished" },
  { match_id: "R05G6", round: 5, game_no: 6, home_team_id: "GI", away_team_id: "AB", home_score: 3, away_score: 9, status: "finished" },
  { match_id: "R05G7", round: 5, game_no: 7, home_team_id: "BI", away_team_id: "KA", home_score: 9, away_score: 8, status: "finished" },
  { match_id: "R05G8", round: 5, game_no: 8, home_team_id: "WI", away_team_id: "AL", home_score: 9, away_score: 10, status: "finished" },
  { match_id: "R06G1", round: 6, game_no: 1, home_team_id: "GI", away_team_id: "TU", home_score: 10, away_score: 8, status: "finished" },
  { match_id: "R06G2", round: 6, game_no: 2, home_team_id: "BI", away_team_id: "WB", home_score: 8, away_score: 12, status: "finished" },
  { match_id: "R06G3", round: 6, game_no: 3, home_team_id: "WI", away_team_id: "AB", home_score: 7, away_score: 10, status: "finished" },
  { match_id: "R06G4", round: 6, game_no: 4, home_team_id: "AL", away_team_id: "KA", home_score: 11, away_score: 12, status: "finished" },
  { match_id: "R06G5", round: 6, game_no: 5, home_team_id: "TU", away_team_id: "BI", home_score: 10, away_score: 9, status: "finished" },
  { match_id: "R06G6", round: 6, game_no: 6, home_team_id: "WI", away_team_id: "GI", home_score: 10, away_score: 11, status: "finished" },
  { match_id: "R06G7", round: 6, game_no: 7, home_team_id: "AL", away_team_id: "WB", home_score: 11, away_score: 10, status: "finished" },
  { match_id: "R06G8", round: 6, game_no: 8, home_team_id: "KA", away_team_id: "AB", home_score: 6, away_score: 7, status: "finished" },
  { match_id: "R07G1", round: 7, game_no: 1, home_team_id: "WI", away_team_id: "TU", home_score: 9, away_score: 5, status: "finished" },
  { match_id: "R07G2", round: 7, game_no: 2, home_team_id: "AL", away_team_id: "BI", home_score: 10, away_score: 7, status: "finished" },
  { match_id: "R07G3", round: 7, game_no: 3, home_team_id: "KA", away_team_id: "GI", home_score: 14, away_score: 3, status: "finished" },
  { match_id: "R07G4", round: 7, game_no: 4, home_team_id: "AB", away_team_id: "WB", home_score: 11, away_score: 7, status: "finished" },
  { match_id: "R07G5", round: 7, game_no: 5, home_team_id: "TU", away_team_id: "AL", home_score: 10, away_score: 5, status: "finished" },
  { match_id: "R07G6", round: 7, game_no: 6, home_team_id: "KA", away_team_id: "WI", home_score: 10, away_score: 11, status: "finished" },
  { match_id: "R07G7", round: 7, game_no: 7, home_team_id: "AB", away_team_id: "BI", home_score: 11, away_score: 3, status: "finished" },
  { match_id: "R07G8", round: 7, game_no: 8, home_team_id: "WB", away_team_id: "GI", home_score: 11, away_score: 9, status: "finished" }
];

/* =========================================================
   Playoffs
   Die Teams werden automatisch aus dem Endstand der Vorrunde gesetzt.
   home/away:  "seed:1"     = Platz 1 der Vorrunde
               "winner:VF1" = Sieger von Spiel VF1
               "loser:VF1"  = Verlierer von Spiel VF1
   slot 1 = erstes Spiel (spiel_1_start), slot 2 = zweites Spiel (spiel_2_start).
   Ergebnis eintragen: home_score, away_score und status: "finished".
   ========================================================= */
const PLAYOFF_DAYS = [
  { day: 1, date: "2026-12-07", title: "Playoff-Montag", note: "" },
  { day: 2, date: "2026-12-14", title: "Finalmontag", note: "" }
];

const PLAYOFF_MATCHES = [
  { match_id: "VF1", stage: "vf", day: 1, slot: 1, field: 1, home: "seed:1", away: "seed:8", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "VF2", stage: "vf", day: 1, slot: 1, field: 2, home: "seed:4", away: "seed:5", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "VF3", stage: "vf", day: 1, slot: 1, field: 3, home: "seed:2", away: "seed:7", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "VF4", stage: "vf", day: 1, slot: 1, field: 4, home: "seed:3", away: "seed:6", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "HF1", stage: "hf", day: 1, slot: 2, field: 1, home: "winner:VF1", away: "winner:VF2", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "HF2", stage: "hf", day: 1, slot: 2, field: 2, home: "winner:VF3", away: "winner:VF4", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "PL1", stage: "pl", day: 1, slot: 2, field: 3, home: "loser:VF1", away: "loser:VF2", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "PL2", stage: "pl", day: 1, slot: 2, field: 4, home: "loser:VF3", away: "loser:VF4", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "F", stage: "final", day: 2, slot: 1, field: 1, home: "winner:HF1", away: "winner:HF2", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "P3", stage: "p3", day: 2, slot: 1, field: 2, home: "loser:HF1", away: "loser:HF2", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "P5", stage: "p5", day: 2, slot: 1, field: 3, home: "winner:PL1", away: "winner:PL2", home_score: "", away_score: "", status: "scheduled" },
  { match_id: "P7", stage: "p7", day: 2, slot: 1, field: 4, home: "loser:PL1", away: "loser:PL2", home_score: "", away_score: "", status: "scheduled" }
];

const PLAYOFF_STAGES = {
  vf: { name: "Viertelfinale", short: "VF", numbered: true },
  hf: { name: "Halbfinale", short: "HF", numbered: true },
  pl: { name: "Platzierung 5–8", short: "PL", numbered: true },
  final: { name: "Finale", short: "Finale" },
  p3: { name: "Spiel um Platz 3", short: "Platz 3" },
  p5: { name: "Spiel um Platz 5", short: "Platz 5" },
  p7: { name: "Spiel um Platz 7", short: "Platz 7" }
};

const PLACEMENT_STAGES = { final: 1, p3: 3, p5: 5, p7: 7 };

const TEAM_QUOTES = {
  TU: [
    "Ich habe drei Augen. Zwei für die Scheibe, eins für deine Ausrede.",
    "Der Wind ist ein Gegner. Ich habe gelernt, ihn zu ignorieren.",
    "Sie nennen mich langsam. Ich nenne es Timing.",
    "Ein Tuatara wartet 100 Jahre. Dein Stallcount ist kürzer.",
    "Die Scheibe lügt nicht. Der Wind schon. Ich auch, aber nur beim Wetter.",
    "Der beste Trickwurf ist der, den dein Team fängt. Meiner war es nicht.",
    "Ich bin nicht alt. Ich bin eine Epoche.",
    "Das dritte Auge sieht den freien Raum. Die anderen beiden sehen den Turnover.",
    "Der Wind darf mitspielen. Er verliert trotzdem.",
    "Wir beißen nicht. Wir warten, bis du müde bist.",
    "Wir sehen alt aus. Das ist Tarnung.",
    "Der dritte Punkt ist der schwerste. Die ersten beiden waren ein Geschenk.",
    "Ein guter Wurf ist wie ein guter Witz. Er kommt an."
  ],
  AL: [
    "Ich habe Flügel. Du hast einen Plan. Meiner endet in der Endzone.",
    "Der Horizont ist kein Ziel. Er ist die Ausrede für meinen Long-Pass.",
    "Gegenwind ist nur Rückenwind mit schlechter Presse.",
    "Ein Albatros landet nicht. Er macht eine Pause in der Endzone.",
    "Kommt der Pass an, war es eine Flanke. Kommt er nicht an, war es ein Auswurf.",
    "Sie nennen es Turnover. Ich nenne es einen sehr langen Pass.",
    "Die Scheibe ist in der Luft. Mein Plan ist es auch.",
    "Über den Wolken sieht man weit. Über dem Feld sieht man den Mitspieler. Meistens.",
    "Meine Spannweite ist beeindruckend. Meine Calls sind es auch.",
    "Ein Flug ohne Ziel ist Freiheit. Ein Wurf ohne Ziel ist ein Auswurf.",
    "Der Wind hat heute die Vorlage gegeben. Ich nehme den Punkt trotzdem selbst.",
    "Wir landen immer auf den Füßen. Meistens in der falschen Endzone.",
    "Höhenflug erlaubt. Übermut ist mein zweiter Vorname."
  ],
  WI: [
    "Die Herde ist mein Schild. Der Cut ist mein Schwert.",
    "Ein Wisent rennt 50 km/h. Ich laufe 5, aber in die richtige Richtung.",
    "Stärke zeigt sich nicht im Stoß. Sie zeigt sich im Standhalten.",
    "Geduld ist eine Waffe. Meine ist geladen.",
    "Bei uns zählt der direkte Vergleich. Ich habe ihn schon auswendig gelernt.",
    "Ein guter Block ist wie ein Baum. Man sieht ihn erst, wenn man reingelaufen ist.",
    "Wenn der Laufweg frei ist, wird aus ‚gleich‘ plötzlich ‚Punkt‘.",
    "Wir sind eine Herde. Wenn einer losläuft, laufen alle. Meistens in dieselbe Richtung.",
    "Wer den Weg kennt, braucht keine laute Stimme. Ich bin trotzdem laut.",
    "Ein Wisent lässt sich nicht provozieren. Unser Captain auch nicht. Meistens.",
    "Manchmal ist der klügste Wurf der, den man nicht wirft. Meistens ist es der, den ich werfe.",
    "Die Herde deckt den Rücken. Der Rest ist Bonus.",
    "Wir haben keine Starspieler. Nur eine Herde, die nicht aufhört, ‚Wechsel!‘ zu rufen.",
    "Ein Wisent kennt keine Furcht. Er kennt nur den direkten Vergleich."
  ],
  BI: [
    "Der Boden bebt, wenn ich komme. Das ist kein Erdbeben. Das ist mein Warm-up.",
    "Ein Bison wiegt 900 kg. Meine Turnover wiegen mehr.",
    "Eine Stampede beeindruckt. Ein geordneter Angriff gewinnt.",
    "Zehn Sekunden sind reichlich Zeit. Bis jemand laut mitzählt.",
    "Ich stürme nicht blind. Ich stürme mit einem sehr überzeugenden Plan. Meistens.",
    "Masse ist kein Argument. Außer beim Box-out.",
    "Die Herde wartet nicht. Der Stallcount auch nicht.",
    "Mein bester Spielzug: niemand fällt um. Auch nicht der Schiedsrichter, den es nicht gibt.",
    "Ein Bison rennt 55 km/h. Ich habe das nur im Trikot stehen.",
    "Der Punkt ist nah. Also bitte keine Heldentaten mehr.",
    "Wir haben die größte Herde. Und die längste Wechseldiskussion.",
    "Ich bin der Sturm. Du bist der Baum. Wir wissen, wie das endet.",
    "Unterschätze nie die Ruhe vor der Stampede."
  ],
  GI: [
    "Ich sehe alles. Auch deinen Turnover, bevor du ihn wirfst.",
    "Der Pass war nicht zu hoch. Du warst nur zu wenig Giraffe.",
    "Von hier oben sieht man den freien Laufweg. Und dass ihn jemand anders läuft.",
    "Ein hoher Wurf ist nur so gut wie der Mensch, der unten mitdenkt.",
    "Mein Kopf ist in den Wolken. Meine Füße sind in der Endzone. Der Rest ist Pendeln.",
    "Hohe Scheiben sind mein Spezialgebiet. Hohe Erwartungen auch.",
    "Ich brauche keine Leiter. Ich bin die Leiter.",
    "Ein Giraffenhals hat sieben Halswirbel. Genau wie du. Nur mehr Platz für Ausreden.",
    "Von oben sieht jeder den freien Raum. Nur wenige laufen rechtzeitig los.",
    "Ein weiter Wurf macht Eindruck. Ein freier Mitspieler macht den Punkt.",
    "Ich habe den besten Überblick der Liga. Deshalb sehe ich als Erstes, wenn es schiefgeht.",
    "Wer über allen steht, sieht alles. Auch den eigenen Fehler.",
    "Unsere Spieler sind zwei Meter groß. Unser erster Schritt ist deutlich kleiner."
  ],
  WB: [
    "Der Regen ist mein Verbündeter. Der Schlamm ist mein Thron.",
    "Nasse Hände, trockene Nerven.",
    "Regen ist kein Wetter. Regen ist ein Heimspiel.",
    "Wasser findet seinen Weg. Mein Pass findet meistens den Gegner.",
    "Schlamm am Trikot? Beweisfoto für einen gelungenen Spieltag.",
    "Wer sich über das Wetter beschwert, hat noch nie im Regen einen Callahan gefangen.",
    "Der Schlamm bleibt am Trikot. Der Punkt bleibt in der Tabelle. Der Rest geht in die Waschmaschine.",
    "Ich bin der Wasserbüffel. Bei Sonne gewinne ich trotzdem.",
    "Nach dem Punkt ist vor dem Gespräch darüber, ob der Fuß noch drin war.",
    "Regen am Spieltag? Ich nenne das optimale Bedingungen.",
    "Untergrund weich. Calls hart.",
    "Nasse Schuhe, kalte Scheibe, warme Stimmung: Herbstliga.",
    "Wer im Regen spielt, braucht keine Ausrede. Nur griffige Schuhe."
  ],
  AB: [
    "Ich habe keine Zähne. Ich habe einen Plan.",
    "Die Nase findet den freien Raum. Die Beine kommen später nach.",
    "Meine Nase ist größer als dein Plan.",
    "Ich bin klein. Du bist groß. Die Lücke ist auf meiner Seite.",
    "Ein Ameisenbär frisst 30.000 Ameisen am Tag. Unser Team hat beim Warm-up schon drei Snacks.",
    "Wir haben einen Riecher für freie Räume. Für nasse Socken leider auch.",
    "Ein guter Cut ist leise. Der Punkt danach ist es nicht.",
    "Unsere Taktik: viele kleine Pässe. Leider auch viele kleine Turnover.",
    "Wir sind die Kleinsten der Liga. Deshalb passen wir in jede Lücke und in jedes Auto zum Auswärtsspiel.",
    "Ein Ameisenbär hat keine Zähne. Deshalb beißen wir uns nicht fest, sondern spielen weiter.",
    "Der längste Punkt beginnt mit dem kürzesten Pass.",
    "Wir sind klein, schnell und hungrig. Meistens auf Snacks.",
    "Kleine Lücke, großer Punkt. Große Lücke: wir sind noch am Überlegen."
  ],
  KA: [
    "Ich springe nicht. Ich fliege kurz.",
    "Hohe Scheiben? Kein Problem. Die Landung ist das Problem.",
    "Kommt der Pass zu hoch, nenne ich es Sprungtraining.",
    "Meine Beine sagen: ‚Noch ein Lauf!‘ Meine Lunge sagt: ‚Nein.‘",
    "Ein Känguru springt 9 Meter weit. Mein erster Schritt macht 3 Meter. Der Rest ist Anlauf.",
    "Schnell sein ist gut. Schnell bremsen ist besser. Ich kann nur Ersteres.",
    "Der Beutel ist für Snacks. Der Punkt ist für die Tabelle.",
    "Ich habe den höchsten Sprung der Liga. Und den lautesten Aufschrei bei der Landung.",
    "Ein Känguru kann rückwärts hüpfen. Unser Handler auch, aber nur im Layout.",
    "Ein Hopser bringt dich nicht in die Endzone. Ein Laufweg schon.",
    "Wir haben einen Beutel. Ihr habt Ausreden. Unserer ist praktischer.",
    "Meine Lunge hat ein eigenes Timeout.",
    "Über Pfützen springen wir. Über Regeln nicht.",
    "Wer hoch springt, landet irgendwo. Ich lande in der Endzone."
  ]
};


const LEAGUE_PLAYERS = [];
const LEAGUE_SETTINGS_ROWS = Object.entries(DEFAULT_SETTINGS).map(([key, value]) => ({ key, value }));

const STATUS = {
  finished: { label: "Endstand", cls: "is-finished" },
  scheduled: { label: "Geplant", cls: "is-scheduled" },
  postponed: { label: "Verlegt", cls: "is-postponed" },
  cancelled: { label: "Abgesagt", cls: "is-cancelled" }
};

const TABS = ["playoffs", "tabelle", "spieltage", "modus"];
const DEFAULT_TAB = "playoffs";
const TAB_TITLES = { playoffs: "Playoffs", tabelle: "Tabelle", spieltage: "Spieltage", modus: "Modus & Teams" };

const state = {
  teams: [],
  matches: [],
  playoffs: [],
  players: [],
  settings: { ...DEFAULT_SETTINGS },
  tab: DEFAULT_TAB,
  teamId: null,
  round: null,
  roundTouched: false,
  loading: false,
  updatedAt: null,
  status: "local",
  demo: { missingLabels: [], failed: [], blocked: false }
};

/* =========================================================
   Kleine Helfer
   ========================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function clean(value) {
  return String(value ?? "").replace(/\u00A0/g, " ").trim();
}

function escapeHtml(value) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, char => map[char]);
}

function safeColor(value) {
  const color = clean(value);
  return /^#[0-9a-f]{6}$/i.test(color) ? color : "#8b8274";
}

function isHttp(url) {
  return /^https?:\/\//i.test(clean(url));
}

function parseScore(value) {
  const raw = clean(value).replace(",", ".");
  if (!raw) return null;
  const number = Number(raw);
  return Number.isFinite(number) ? number : null;
}

function toInt(value) {
  const number = parseInt(clean(value), 10);
  return Number.isFinite(number) ? number : 0;
}

function fmtScore(value) {
  if (typeof value !== "number") return "–";
  return Number.isInteger(value) ? String(value) : String(value).replace(".", ",");
}

function formatDiff(value) {
  if (value > 0) return `+${value}`;
  return String(value);
}

function formatTime(date) {
  return date.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
}

function timeRange(start, end) {
  const from = clean(start);
  const to = clean(end);
  if (from && to) return `${from}–${to} Uhr`;
  if (from) return `ab ${from} Uhr`;
  if (to) return `bis ${to} Uhr`;
  return "";
}

/* =========================================================
   CSV laden und normalisieren
   ========================================================= */
async function fetchCsv(url) {
  if (typeof Papa === "undefined") {
    throw new Error("PapaParse ist nicht geladen.");
  }

  const target = new URL(url);
  target.searchParams.set("_", String(Date.now()));

  const response = await fetch(target.toString(), { cache: "no-store" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const text = await response.text();
  if (!text.trim()) throw new Error("Leere Antwort");
  if (/^\s*</.test(text)) throw new Error("Antwort ist kein CSV");

  const parsed = Papa.parse(text, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: header => header.replace(/^\uFEFF/, "").trim().toLowerCase()
  });

  if (parsed.errors && parsed.errors.length) {
    console.warn("[TVE] CSV-Warnungen:", parsed.errors);
  }

  return parsed.data.filter(row => row && Object.values(row).some(value => clean(value) !== ""));
}

async function loadJob(job) {
  if (!isHttp(job.url)) {
    return { job, rows: job.demo, demo: true, reason: "missing" };
  }

  try {
    const rows = await fetchCsv(job.url);
    if (!rows.length) throw new Error("Keine Zeilen");
    return { job, rows, demo: false };
  } catch (error) {
    console.warn(`[TVE] ${job.label} konnten nicht geladen werden.`, error);
    return { job, rows: job.demo, demo: true, reason: "failed", error };
  }
}

function normalizeTeams(rows) {
  const teams = new Map();

  rows.forEach(row => {
    const rawId = clean(row.team_id) || clean(row.id);
    if (!rawId) return;

    const id = rawId.toUpperCase();
    teams.set(id, {
      id,
      name: clean(row.name) || rawId,
      short: (clean(row.short) || rawId).toUpperCase().slice(0, 4),
      color: safeColor(row.color)
    });
  });

  return [...teams.values()];
}

function normalizeMatches(rows) {
  const matches = [];

  rows.forEach(row => {
    const home = clean(row.home_team_id).toUpperCase();
    const away = clean(row.away_team_id).toUpperCase();
    if (!home || !away) return;

    const homeScore = parseScore(row.home_score);
    const awayScore = parseScore(row.away_score);
    let status = clean(row.status).toLowerCase();

    if (!Object.prototype.hasOwnProperty.call(STATUS, status)) {
      status = homeScore !== null && awayScore !== null ? "finished" : "scheduled";
    }

    const round = toInt(row.round);
    const gameNo = toInt(row.game_no);

    matches.push({
      id: clean(row.match_id) || `${round}-${gameNo}-${home}-${away}`,
      round: round > 0 ? round : 0,
      gameNo: gameNo > 0 ? gameNo : 0,
      home,
      away,
      homeScore,
      awayScore,
      status
    });
  });

  return matches;
}

function normalizePlayers(rows) {
  return rows
    .map(row => {
      const teamId = clean(row.team_id).toUpperCase();
      const name = clean(row.name);
      if (!teamId || !name) return null;

      return {
        teamId,
        name,
        role: clean(row.role) || "Spieler",
        sort: toInt(row.sort) || 999
      };
    })
    .filter(Boolean);
}

function normalizeSettings(rows) {
  const settings = { ...DEFAULT_SETTINGS };

  rows.forEach(row => {
    const key = clean(row.key);
    const value = clean(row.value);
    if (key && value !== "") settings[key] = value;
  });

  return settings;
}

function normalizePlayoffMatches(rows) {
  return rows
    .map(row => {
      const homeScore = parseScore(row.home_score);
      const awayScore = parseScore(row.away_score);
      let status = clean(row.status).toLowerCase();

      if (!Object.prototype.hasOwnProperty.call(STATUS, status)) {
        status = homeScore !== null && awayScore !== null ? "finished" : "scheduled";
      }

      return {
        id: clean(row.match_id).toUpperCase(),
        stage: clean(row.stage).toLowerCase(),
        day: toInt(row.day) || 1,
        slot: toInt(row.slot) || 1,
        field: toInt(row.field),
        homeRef: clean(row.home),
        awayRef: clean(row.away),
        homeScore,
        awayScore,
        status
      };
    })
    .filter(match => match.id && match.homeRef && match.awayRef);
}

/* =========================================================
   Daten laden
   ========================================================= */
async function loadData() {
  if (state.loading) return;
  state.loading = true;
  setLoading(true);

  try {
    const jobs = [
      { key: "teams", label: "Teams", url: CONFIG.teamsUrl, demo: LEAGUE_TEAMS },
      { key: "matches", label: "Spiele", url: CONFIG.matchesUrl, demo: LEAGUE_MATCHES },
      { key: "players", label: "Spieler", url: CONFIG.playersUrl, demo: LEAGUE_PLAYERS },
      { key: "settings", label: "Einstellungen", url: CONFIG.settingsUrl, demo: LEAGUE_SETTINGS_ROWS }
    ];

    const results = await Promise.all(jobs.map(loadJob));
    const byKey = Object.fromEntries(results.map(result => [result.job.key, result]));
    const allowDemo = CONFIG.useDemoIfEmpty;
    const failedLabels = [];

    const pick = key => {
      const result = byKey[key];

      if (result.reason === "missing" && !allowDemo) return [];
      if (result.reason === "failed") {
        if (key === "teams" || key === "matches") failedLabels.push(result.job.label);
        if (!allowDemo) return [];
      }

      return result.rows;
    };

    const teamRows = pick("teams");
    const matchRows = pick("matches");
    const playerRows = pick("players");
    const settingsRows = pick("settings");

    const pairUsesLocal = byKey.teams.demo || byKey.matches.demo;

    if (pairUsesLocal && allowDemo) {
      state.teams = normalizeTeams(LEAGUE_TEAMS);
      state.matches = normalizeMatches(LEAGUE_MATCHES);
      state.players = normalizePlayers(LEAGUE_PLAYERS);
    } else {
      state.teams = normalizeTeams(teamRows);
      state.matches = normalizeMatches(matchRows);
      state.players = normalizePlayers(playerRows);
    }

    state.settings = normalizeSettings(settingsRows.length ? settingsRows : LEAGUE_SETTINGS_ROWS);
    state.playoffs = normalizePlayoffMatches(PLAYOFF_MATCHES);

    const missingLabels = ["teams", "matches"]
      .filter(key => byKey[key].reason === "missing")
      .map(key => byKey[key].job.label);

    const hasLiveSources = isHttp(CONFIG.teamsUrl) && isHttp(CONFIG.matchesUrl);

    state.demo = {
      missingLabels,
      failed: failedLabels,
      blocked: !allowDemo && (missingLabels.length > 0 || failedLabels.length > 0)
    };
    state.status = state.demo.blocked
      ? "error"
      : failedLabels.length
        ? "demo"
        : hasLiveSources
          ? "live"
          : "local";
    state.updatedAt = new Date();

    if (state.round === null || !state.roundTouched) state.round = defaultRound();

    render();
  } catch (error) {
    console.error("[TVE] Daten konnten nicht geladen werden.", error);
    state.teams = [];
    state.matches = [];
    state.players = [];
    state.playoffs = [];
    state.demo = { missingLabels: [], failed: ["Daten"], blocked: true };
    state.status = "error";
    state.updatedAt = new Date();
    render();
  } finally {
    state.loading = false;
    setLoading(false);
  }
}

function setLoading(isLoading) {
  const button = $("#refreshBtn");
  if (!button) return;
  button.classList.toggle("is-loading", isLoading);
  button.disabled = isLoading;
  button.setAttribute("aria-busy", String(isLoading));
}

/* =========================================================
   Berechnungen
   ========================================================= */
function getFinishedMatches() {
  return state.matches.filter(match =>
    match.status === "finished" &&
    match.homeScore !== null &&
    match.awayScore !== null
  );
}

function latestFinishedRound() {
  const rounds = getFinishedMatches()
    .map(match => match.round)
    .filter(round => round > 0);

  return rounds.length ? Math.max(...rounds) : null;
}

function defaultRound() {
  return latestFinishedRound() || 1;
}

function teamById(id) {
  const key = clean(id).toUpperCase();
  return state.teams.find(team => team.id === key) || {
    id: key,
    name: key || "Unbekannt",
    short: (key || "?").slice(0, 3),
    color: "#8b8274"
  };
}

function headToHeadStats(group) {
  const ids = new Set(group.map(row => row.team.id));
  const stats = new Map(group.map(row => [row.team.id, { wins: 0, diff: 0, scored: 0 }]));

  getFinishedMatches().forEach(match => {
    const home = clean(match.home).toUpperCase();
    const away = clean(match.away).toUpperCase();
    if (!ids.has(home) || !ids.has(away)) return;

    const homeStats = stats.get(home);
    const awayStats = stats.get(away);

    homeStats.scored += match.homeScore;
    awayStats.scored += match.awayScore;
    homeStats.diff += match.homeScore - match.awayScore;
    awayStats.diff += match.awayScore - match.homeScore;

    if (match.homeScore > match.awayScore) homeStats.wins += 1;
    else if (match.awayScore > match.homeScore) awayStats.wins += 1;
  });

  return stats;
}

function rankTiedGroup(group) {
  if (group.length < 2) return group;

  const headToHead = headToHeadStats(group);
  const stat = row => headToHead.get(row.team.id);

  // DFV B.2: Kriterien der Reihe nach auf die ganze Gruppe anwenden. Bleibt eine
  // Untergruppe gleichauf, wird sie nur mit den Spielen untereinander neu bewertet.
  const criteria = [
    row => stat(row).wins,
    row => stat(row).diff,
    row => row.diff,
    row => stat(row).scored,
    row => row.scored
  ];

  for (const criterion of criteria) {
    const buckets = new Map();

    group.forEach(row => {
      const value = criterion(row);
      if (!buckets.has(value)) buckets.set(value, []);
      buckets.get(value).push(row);
    });

    if (buckets.size === 1) continue;

    return [...buckets.keys()]
      .sort((a, b) => b - a)
      .flatMap(value => rankTiedGroup(buckets.get(value)));
  }

  return [...group].sort((a, b) =>
    a.team.name.localeCompare(b.team.name, "de", { sensitivity: "base" })
  );
}

function computeStandings() {
  const rows = new Map();

  state.teams.forEach(team => {
    rows.set(team.id, {
      team,
      played: 0,
      wins: 0,
      losses: 0,
      scored: 0,
      against: 0
    });
  });

  const getRow = id => {
    if (!rows.has(id)) {
      rows.set(id, {
        team: teamById(id),
        played: 0,
        wins: 0,
        losses: 0,
        scored: 0,
        against: 0
      });
    }
    return rows.get(id);
  };

  getFinishedMatches().forEach(match => {
    const home = getRow(match.home);
    const away = getRow(match.away);

    home.played += 1;
    away.played += 1;
    home.scored += match.homeScore;
    home.against += match.awayScore;
    away.scored += match.awayScore;
    away.against += match.homeScore;

    if (match.homeScore > match.awayScore) {
      home.wins += 1;
      away.losses += 1;
    } else if (match.homeScore < match.awayScore) {
      away.wins += 1;
      home.losses += 1;
    }
  });

  const ranked = [...rows.values()].map(row => ({ ...row, diff: row.scored - row.against }));
  const groups = new Map();

  ranked.forEach(row => {
    if (!groups.has(row.wins)) groups.set(row.wins, []);
    groups.get(row.wins).push(row);
  });

  // DFV-/WFDF-Rangfolge: Siege, dann direkter Vergleich der punktgleichen Teams,
  // erst danach Gesamt-Punktedifferenz und erzielte Punkte.
  return [...groups.keys()]
    .sort((a, b) => b - a)
    .flatMap(wins => rankTiedGroup(groups.get(wins)));
}

function roundNumbers() {
  const highestMatchRound = state.matches.reduce((max, match) => Math.max(max, match.round || 0), 0);
  const highest = Math.max(1, highestMatchRound, state.round || 0);
  return Array.from({ length: highest }, (_, index) => index + 1);
}

function compareMatches(a, b) {
  return (a.gameNo || 0) - (b.gameNo || 0) || a.id.localeCompare(b.id);
}

function isRegularSeasonComplete() {
  return state.matches.length > 0 && state.matches.every(match =>
    match.status === "cancelled" ||
    (match.status === "finished" && match.homeScore !== null && match.awayScore !== null)
  );
}

function slotTime(slot) {
  return clean(slot === 2 ? state.settings.spiel_2_start : state.settings.spiel_1_start);
}

function chunk(list, size) {
  const parts = [];
  for (let index = 0; index < list.length; index += size) parts.push(list.slice(index, index + size));
  return parts;
}

function teamForm(teamId, count = 5) {
  return getFinishedMatches()
    .filter(match => match.home === teamId || match.away === teamId)
    .sort((a, b) => (a.round || 0) - (b.round || 0) || compareMatches(a, b))
    .slice(-count)
    .map(match => {
      const own = match.home === teamId ? match.homeScore : match.awayScore;
      const other = match.home === teamId ? match.awayScore : match.homeScore;
      return own > other;
    });
}

/* =========================================================
   Playoffs berechnen
   ========================================================= */
function playoffDay(day) {
  return PLAYOFF_DAYS.find(entry => entry.day === day) || { day, date: "", title: `Playoff-Tag ${day}`, note: "" };
}

function parseDay(value) {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean(value));
  return parts ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3])) : null;
}

function formatDayLong(value) {
  const date = parseDay(value);
  return date ? date.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }) : "";
}

function formatDayShort(value) {
  const date = parseDay(value);
  return date ? date.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" }) : "";
}

function daysUntil(value) {
  const date = parseDay(value);
  if (!date) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((date - today) / 86400000);
}

function countdownLabel(days) {
  if (days === null) return "";
  if (days < 0) return "Ergebnisse folgen";
  if (days === 0) return "Heute";
  if (days === 1) return "Morgen";
  return `in ${days} Tagen`;
}

function playoffNumber(id) {
  return (clean(id).match(/\d+$/) || [""])[0];
}

function playoffShortName(id) {
  const match = state.playoffs.find(candidate => candidate.id === id);
  const stage = match && PLAYOFF_STAGES[match.stage];
  if (!stage) return id;
  const number = playoffNumber(id);
  return stage.numbered && number ? `${stage.short} ${number}` : stage.short;
}

function playoffTitle(match) {
  const stage = PLAYOFF_STAGES[match.stage];
  if (!stage) return match.id;
  const number = playoffNumber(match.id);
  return stage.numbered && number ? `${stage.name} ${number}` : stage.name;
}

function playoffCardName(match) {
  const stage = PLAYOFF_STAGES[match.stage];
  if (!stage) return match.id;
  if (stage.numbered || match.stage === "p5" || match.stage === "p7") {
    return playoffShortName(match.id);
  }
  return playoffTitle(match);
}

function resolvePlayoffSide(ref, seeds, results) {
  const [kind, key = ""] = ref.includes(":") ? ref.split(":") : ["team", ref];
  const type = kind.trim().toLowerCase();
  const value = key.trim().toUpperCase();

  if (type === "seed") {
    const seed = toInt(value);
    const id = seeds[seed - 1];
    return id ? { team: teamById(id), seed } : { placeholder: `Platz ${seed} der Vorrunde`, seed };
  }

  if (type === "winner" || type === "loser") {
    const source = results.get(value);
    const pick = source && (type === "winner" ? source.winner : source.loser);
    if (pick) return { team: pick.team, seed: pick.seed };
    return { placeholder: `${type === "winner" ? "Sieger" : "Verlierer"} ${playoffShortName(value)}` };
  }

  return { team: teamById(value), seed: seeds.indexOf(value) + 1 || null };
}

function resolvePlayoffs() {
  const seeds = computeStandings().map(row => row.team.id);
  const results = new Map();

  return state.playoffs.map(match => {
    const home = resolvePlayoffSide(match.homeRef, seeds, results);
    const away = resolvePlayoffSide(match.awayRef, seeds, results);
    const hasScore = match.status === "finished" && match.homeScore !== null && match.awayScore !== null;
    let winner = null;
    let loser = null;

    if (hasScore && home.team && away.team && match.homeScore !== match.awayScore) {
      [winner, loser] = match.homeScore > match.awayScore ? [home, away] : [away, home];
    }

    const resolved = { ...match, home, away, hasScore, winner, loser };
    results.set(match.id, resolved);
    return resolved;
  });
}

function playoffPlacements(resolved) {
  const rows = [];

  resolved.forEach(match => {
    const base = PLACEMENT_STAGES[match.stage];
    if (!base) return;
    const title = playoffTitle(match);
    rows.push({ place: base, team: match.winner ? match.winner.team : null, hint: `Sieger ${title}` });
    rows.push({ place: base + 1, team: match.loser ? match.loser.team : null, hint: `Verlierer ${title}` });
  });

  return rows.sort((a, b) => a.place - b.place);
}

/* =========================================================
   Rendern
   ========================================================= */
function render() {
  const route = parseRoute();
  state.tab = route.tab;
  state.teamId = route.teamId;

  if (route.tab === DEFAULT_TAB && location.hash.startsWith("#team/")) {
    history.replaceState(null, "", `#${DEFAULT_TAB}`);
  }

  showView();
  renderChrome();
  renderNotice();
  renderPlayoffs();
  renderTabelle();
  renderSpieltage();
  renderModus();
  renderTeam();
  renderFooter();
}

function parseRoute() {
  const hash = location.hash.replace(/^#/, "");

  if (hash.startsWith("team/")) {
    let teamId = "";
    try {
      teamId = decodeURIComponent(hash.slice(5)).trim().toUpperCase();
    } catch {
      teamId = "";
    }
    return teamId
      ? { tab: "team", teamId }
      : { tab: DEFAULT_TAB, teamId: null };
  }

  return { tab: TABS.includes(hash) ? hash : DEFAULT_TAB, teamId: null };
}

const VIEWS = [...TABS, "team"];

function showView() {
  VIEWS.forEach(tab => {
    const view = document.getElementById(`view-${tab}`);
    if (view) view.hidden = tab !== state.tab;
  });

  const activeTab = state.tab === "team" ? "tabelle" : state.tab;

  $$(".site-nav a").forEach(link => {
    const active = link.dataset.tab === activeTab;
    link.classList.toggle("is-active", active);
    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function renderChrome() {
  const league = state.settings.league_name || "TVE Fall League";
  const season = state.settings.season || "";

  $("#brandName").textContent = league;
  $("#brandSeason").textContent = season ? `Saison ${season}` : "";
  $("#brandSeason").hidden = !season;

  $$("[data-league-meta]").forEach(element => {
    element.textContent = season ? `${league} · Saison ${season}` : league;
  });

  document.title = state.tab === "team"
    ? `${league} – ${state.teams.find(team => team.id === state.teamId)?.name || "Team nicht gefunden"}`
    : `${league} – ${TAB_TITLES[state.tab] || "Playoffs"}`;
}

function renderNotice() {
  const element = $("#notice");
  let text = "";

  if (state.demo.blocked) {
    text = "Keine Daten verfügbar. Bitte später erneut laden.";
  } else if (state.demo.failed.length) {
    text = "Live-Daten nicht erreichbar. Es wird der letzte Stand angezeigt.";
  }

  element.textContent = text;
  element.hidden = !text;
}

/* ---------- Playoffs ---------- */
function renderPlayoffs() {
  const bracket = $("#bracket");
  if (!bracket) return;

  const resolved = resolvePlayoffs();
  const byStage = stage => resolved
    .filter(match => match.stage === stage)
    .sort((a, b) => a.id.localeCompare(b.id, "de", { numeric: true }));

  renderPlayoffHero(resolved);

  if (!resolved.length) {
    bracket.innerHTML = emptyState("Noch keine Playoff-Spiele", "Der Playoff-Baum erscheint, sobald die Spiele eingetragen sind.");
    $("#consolation").innerHTML = "";
    $("#poSchedule").innerHTML = "";
    $("#poPlaces").innerHTML = "";
    return;
  }

  const quarter = byStage("vf");
  const semi = byStage("hf");
  const final = byStage("final");
  const third = byStage("p3");

  bracket.innerHTML = `
    <div class="bk-col bk-col-vf">
      ${bracketHead("Viertelfinale", quarter)}
      <div class="bk-body">
        ${chunk(quarter, 2).map(pair => `
          <div class="bk-slot"><div class="bk-pair">${pair.map(match => bracketCard(match)).join("")}</div></div>
        `).join("")}
      </div>
    </div>
    <div class="bk-col bk-col-hf">
      ${bracketHead("Halbfinale", semi)}
      <div class="bk-body">
        ${semi.map(match => `<div class="bk-slot">${bracketCard(match)}</div>`).join("")}
      </div>
    </div>
    <div class="bk-col bk-col-f">
      ${bracketHead("Finale", final)}
      <div class="bk-body bk-final-body">
        <div class="bk-final-top"></div>
        <div class="bk-final-mid">${final.map(match => bracketCard(match, "is-final")).join("")}</div>
        <div class="bk-final-bottom">${third.map(match => bracketCard(match, "is-third")).join("")}</div>
      </div>
    </div>
  `;

  const placementRound = byStage("pl");
  const placementFinals = [...byStage("p5"), ...byStage("p7")];

  $("#consolation").innerHTML = [
    ["Halbfinale 5–8", placementRound],
    ["Spiele um Platz 5 und 7", placementFinals]
  ]
    .filter(([, matches]) => matches.length)
    .map(([title, matches]) => `
      <div class="cons-col">
        ${bracketHead(title, matches)}
        <div class="cons-cards">${matches.map(match => bracketCard(match)).join("")}</div>
      </div>
    `).join("");

  $("#poSchedule").innerHTML = playoffSchedule(resolved);

  $("#poPlaces").innerHTML = playoffPlacements(resolved).map(row => `
    <li class="place ${row.place === 1 ? "is-first" : ""} ${row.team ? "" : "is-open"}">
      <span class="place-no">${row.place}</span>
      ${row.team
        ? `<a class="place-team" href="#team/${encodeURIComponent(row.team.id)}"><span class="swatch" style="background:${row.team.color}" aria-hidden="true"></span>${escapeHtml(row.team.name)}</a>`
        : `<span class="place-team">${escapeHtml(row.hint)}</span>`}
    </li>
  `).join("");
}

function bracketHead(title, matches) {
  const first = matches[0];
  const time = first ? slotTime(first.slot) : "";
  const when = first
    ? [formatDayShort(playoffDay(first.day).date), time ? `${time} Uhr` : ""].filter(Boolean).join(" · ")
    : "";

  return `<div class="bk-head"><h3>${escapeHtml(title)}</h3><span>${escapeHtml(when)}</span></div>`;
}

function bracketCard(match, extra = "") {
  const status = match.hasScore
    ? "Endstand"
    : match.status === "postponed" || match.status === "cancelled"
      ? STATUS[match.status].label
      : "";
  const meta = [match.field ? `Feld ${match.field}` : "", status].filter(Boolean).join(" · ");

  return `
    <article class="bk-card ${extra} ${match.hasScore ? "is-done" : ""}">
      <header class="bk-card-head">
        <span>${escapeHtml(playoffCardName(match))}</span>
        <span>${escapeHtml(meta)}</span>
      </header>
      ${bracketRow(match.home, match.homeScore, match)}
      ${bracketRow(match.away, match.awayScore, match)}
    </article>
  `;
}

function bracketRow(side, score, match) {
  if (!side.team) {
    return `
      <div class="bk-row is-tbd">
        <span class="bk-seed" aria-hidden="true"></span>
        <span class="bk-name">${escapeHtml(side.placeholder)}</span>
        <span class="bk-score">–</span>
      </div>
    `;
  }

  const won = match.winner && match.winner.team.id === side.team.id;
  const lost = match.loser && match.loser.team.id === side.team.id;

  return `
    <a class="bk-row ${won ? "is-win" : ""} ${lost ? "is-loss" : ""}" href="#team/${encodeURIComponent(side.team.id)}" style="--team:${side.team.color}">
      <span class="bk-seed">${side.seed ? `<span class="sr-only">Setzplatz </span>${side.seed}` : ""}</span>
      <span class="bk-name">${escapeHtml(side.team.name)}</span>
      <span class="bk-score">${match.hasScore ? fmtScore(score) : "–"}</span>
    </a>
  `;
}

function renderPlayoffHero(resolved) {
  const host = $("#poNext");
  if (!host) return;

  const final = resolved.find(match => match.stage === "final");

  if (final && final.winner) {
    const champion = final.winner.team;
    const high = Math.max(final.homeScore, final.awayScore);
    const low = Math.min(final.homeScore, final.awayScore);
    host.innerHTML = `
      <p class="next-kicker">Meister ${escapeHtml(state.settings.season ? `Saison ${state.settings.season}` : "")}</p>
      <p class="next-champ"><span class="swatch" style="background:${champion.color}" aria-hidden="true"></span>${escapeHtml(champion.name)}</p>
      <p class="next-sub">Finale ${fmtScore(high)}:${fmtScore(low)} gegen ${escapeHtml(final.loser.team.name)}</p>
    `;
    return;
  }

  const open = resolved.filter(match => !match.hasScore && match.status !== "cancelled");

  if (!open.length) {
    host.innerHTML = `<p class="next-kicker">Playoffs</p><p class="next-date">Noch keine Termine</p>`;
    return;
  }

  const dayNo = Math.min(...open.map(match => match.day));
  const day = playoffDay(dayNo);
  const matches = resolved.filter(match => match.day === dayNo);
  const slots = [...new Set(matches.map(match => match.slot))].sort((a, b) => a - b);
  const days = daysUntil(day.date);

  const program = slots.map(slot => {
    const stages = [...new Set(matches
      .filter(match => match.slot === slot)
      .map(match => (PLAYOFF_STAGES[match.stage] || { name: match.stage }).name))];
    return `<li><span>${escapeHtml(slotTime(slot) || `Spiel ${slot}`)}</span>${escapeHtml(stages.join(" · "))}</li>`;
  }).join("");

  let count = "";
  if (days === 0) count = `<div class="next-count is-today"><strong>Heute</strong></div>`;
  else if (days > 0) count = `<div class="next-count"><strong>${days}</strong><span>${days === 1 ? "Tag" : "Tage"}</span></div>`;

  host.innerHTML = `
    <div class="next-top">
      <div>
        <p class="next-kicker">Nächster Termin · ${escapeHtml(day.title)}</p>
        <p class="next-date">${escapeHtml(formatDayLong(day.date) || day.title)}</p>
      </div>
      ${count}
    </div>
    <ul class="next-program">${program}</ul>
  `;
}

function playoffSchedule(resolved) {
  const days = [...new Set(resolved.map(match => match.day))].sort((a, b) => a - b);

  return days.map(dayNo => {
    const day = playoffDay(dayNo);
    const matches = resolved.filter(match => match.day === dayNo);
    const slots = [...new Set(matches.map(match => match.slot))].sort((a, b) => a - b);
    const done = matches.every(match => match.hasScore || match.status === "cancelled");
    const badge = done ? "Gespielt" : countdownLabel(daysUntil(day.date));

    return `
      <article class="day-card">
        <header class="day-head">
          <div>
            <p class="day-kicker">${escapeHtml(day.title)}</p>
            <h3>${escapeHtml(formatDayLong(day.date) || day.title)}</h3>
          </div>
          ${badge ? `<span class="day-badge ${done ? "is-done" : ""}">${escapeHtml(badge)}</span>` : ""}
        </header>
        ${slots.map(slot => `
          <div class="slot">
            <div class="slot-time">${escapeHtml(slotTime(slot) || `Spiel ${slot}`)}</div>
            <ul class="slot-list">
              ${matches
                .filter(match => match.slot === slot)
                .sort((a, b) => (a.field || 0) - (b.field || 0))
                .map(scheduleLine)
                .join("")}
            </ul>
          </div>
        `).join("")}
        ${day.note ? `<p class="day-note">${escapeHtml(day.note)}</p>` : ""}
      </article>
    `;
  }).join("");
}

function scheduleLine(match) {
  const name = side => side.team
    ? `<a href="#team/${encodeURIComponent(side.team.id)}">${escapeHtml(side.team.name)}</a>`
    : `<em>${escapeHtml(side.placeholder)}</em>`;

  return `
    <li>
      <span class="sl-field">${match.field ? `Feld ${match.field}` : ""}</span>
      <span class="sl-stage">${escapeHtml(playoffShortName(match.id))}</span>
      <span class="sl-teams">${name(match.home)}<i>–</i>${name(match.away)}</span>
      ${match.hasScore ? `<span class="sl-score">${fmtScore(match.homeScore)}:${fmtScore(match.awayScore)}</span>` : ""}
    </li>
  `;
}

/* ---------- Tabelle ---------- */
function renderTabelle() {
  const finished = getFinishedMatches();
  const latest = latestFinishedRound();
  const complete = isRegularSeasonComplete();
  const updated = state.updatedAt ? formatTime(state.updatedAt) : "–";

  $("#heroRound").textContent = complete ? "Endstand" : latest ? `Spieltag ${latest}` : "Saisonstart";
  $("#heroLabel").textContent = complete ? "Vorrunde abgeschlossen" : "Aktueller Stand";
  $("#heroSub").innerHTML =
    `${state.teams.length} Teams · ${finished.length} ${finished.length === 1 ? "Spiel" : "Spiele"} gespielt` +
    `<br>Aktualisiert ${escapeHtml(updated)} Uhr`;
  $("#heroLede").textContent = complete
    ? "Die Vorrunde ist gespielt. Diese Reihenfolge ist die Setzliste für die Playoffs."
    : "Die Rangliste wird automatisch aus allen gespielten Spielen berechnet.";

  const host = $("#standings");

  if (!state.teams.length && !state.matches.length) {
    host.innerHTML = emptyState("Noch keine Teams hinterlegt", "Sobald die Teams eingetragen sind, erscheinen sie hier.");
    renderDailyQuote();
    return;
  }

  const rows = computeStandings();
  const noResults = finished.length === 0;

  host.innerHTML = `
    ${noResults ? `<p class="empty-note">Noch keine Ergebnisse eingetragen. Die Rangliste füllt sich nach dem ersten gespielten Spiel.</p>` : ""}
    <table class="standings">
      <caption class="sr-only">Tabelle der ${escapeHtml(state.settings.league_name || "TVE Fall League")}</caption>
      <thead>
        <tr>
          <th>Platz</th>
          <th>Team</th>
          <th class="num hide-sm">Sp</th>
          <th class="num">S</th>
          <th class="num">N</th>
          <th class="num">Diff</th>
          <th class="form-col hide-sm">Form</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((row, index) => standingsRow(row, index)).join("")}
      </tbody>
    </table>
  `;

  renderDailyQuote();
}

function standingsRow(row, index) {
  const rank = index + 1;
  const diffClass = row.diff > 0 ? "plus" : row.diff < 0 ? "minus" : "";
  const leader = rank === 1 && row.played > 0;
  const form = teamForm(row.team.id);

  return `
    <tr class="${leader ? "is-leader" : ""}" data-team="${escapeHtml(row.team.id)}" style="--team:${row.team.color}">
      <td><span class="rank">${rank}</span></td>
      <td>
        <a class="team team-link" href="#team/${encodeURIComponent(row.team.id)}">
          <span class="swatch" style="background:${row.team.color}" aria-hidden="true"></span>
          <span class="team-name">${escapeHtml(row.team.name)}</span>
          <span class="team-code">${escapeHtml(row.team.short)}</span>
        </a>
      </td>
      <td class="num hide-sm">${row.played}</td>
      <td class="num">${row.wins}</td>
      <td class="num">${row.losses}</td>
      <td class="num diff ${diffClass}">${formatDiff(row.diff)}</td>
      <td class="form-col hide-sm">
        <span class="form">
          ${form.map(win => `<i class="${win ? "w" : "l"}" aria-hidden="true"></i>`).join("")}
          <span class="sr-only">Letzte Spiele: ${form.map(win => (win ? "Sieg" : "Niederlage")).join(", ")}</span>
        </span>
      </td>
    </tr>
  `;
}

/* ---------- Spieltage ---------- */
function renderSpieltage() {
  const rounds = roundNumbers();

  if (state.round === null || !rounds.includes(state.round)) {
    state.round = defaultRound();
  }

  const chips = $("#roundChips");
  chips.innerHTML = rounds.map(round => `
    <button class="round-btn" type="button" data-round="${round}"
      aria-pressed="${round === state.round}" aria-label="Spieltag ${round}">${round}</button>
  `).join("");

  $("#roundCount").textContent = `Vorrunde · Spieltag 1 bis ${rounds[rounds.length - 1]}`;
  $("#roundTitle").textContent = `Spieltag ${state.round}`;

  const matches = state.matches
    .filter(match => match.round === state.round)
    .sort(compareMatches);
  const finished = getFinishedMatches().filter(match => match.round === state.round).length;

  $("#roundMeta").textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? "Spiel" : "Spiele"}${finished ? ` · ${finished} gespielt` : ""}`
    : "Noch keine Spiele eingetragen";

  const groups = [1, 2]
    .map(slot => ({ slot, matches: matches.filter(match => (match.gameNo > 4 ? 2 : 1) === slot) }))
    .filter(group => group.matches.length);

  $("#roundMatches").innerHTML = matches.length
    ? groups.map(group => {
      const time = slotTime(group.slot);
      return `
        <div class="slot-group">
          <div class="slot-group-head">
            <span class="slot-chip">${escapeHtml(time ? `${time} Uhr` : `Spiel ${group.slot}`)}</span>
            <span>${group.slot === 1 ? "Erstes Spiel" : "Zweites Spiel"}</span>
          </div>
          <div class="match-grid">${group.matches.map(match => matchRow(match, { withTime: false })).join("")}</div>
        </div>
      `;
    }).join("")
    : `<p class="empty-note">Für Spieltag ${state.round} sind noch keine Spiele eingetragen.</p>`;

  const active = chips.querySelector('[aria-pressed="true"]');
  if (active && !$("#view-spieltage").hidden && chips.scrollWidth > chips.clientWidth + 1) {
    chips.scrollLeft = Math.max(0, active.offsetLeft - chips.clientWidth / 2 + active.offsetWidth / 2);
  }
}

function matchRow(match, { withTime = true } = {}) {
  const status = STATUS[match.status] || STATUS.scheduled;
  const hasScore = match.status === "finished" && match.homeScore !== null && match.awayScore !== null;
  const time = slotTime(match.gameNo > 4 ? 2 : 1);
  const label = withTime && time ? `${time} Uhr` : match.gameNo ? `Spiel ${match.gameNo}` : "Spiel";

  return matchCard({
    home: { team: teamById(match.home) },
    away: { team: teamById(match.away) },
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    hasScore,
    label,
    status: status.label,
    statusCls: status.cls
  });
}

function playoffMatchRow(match) {
  const day = playoffDay(match.day);
  const time = slotTime(match.slot);
  const status = match.hasScore ? STATUS.finished : STATUS[match.status] || STATUS.scheduled;
  const when = [formatDayShort(day.date), time ? `${time} Uhr` : "", match.field ? `Feld ${match.field}` : ""]
    .filter(Boolean)
    .join(" · ");

  return matchCard({
    home: match.home,
    away: match.away,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    hasScore: match.hasScore,
    label: `${playoffTitle(match)} · ${when}`,
    status: status.label,
    statusCls: status.cls,
    extra: "is-playoff"
  });
}

function matchCard({ home, away, homeScore, awayScore, hasScore, label, status, statusCls = "", extra = "" }) {
  const homeWin = hasScore && homeScore > awayScore;
  const awayWin = hasScore && awayScore > homeScore;

  return `
    <article class="match ${extra}">
      <div class="match-top">
        <span class="match-label">${escapeHtml(label)}</span>
        <span class="match-status ${statusCls}">${escapeHtml(status)}</span>
      </div>
      <div class="match-main">
        ${matchSide(home, "home", homeWin, awayWin)}
        <span class="match-score ${hasScore ? "" : "is-empty"}">
          ${hasScore ? `${fmtScore(homeScore)}<i>:</i>${fmtScore(awayScore)}` : "–:–"}
        </span>
        ${matchSide(away, "away", awayWin, homeWin)}
      </div>
    </article>
  `;
}

function matchSide(side, position, win, loss) {
  const cls = `match-side ${position} ${win ? "win" : loss ? "loss" : ""}`;

  if (!side.team) {
    return `<div class="${cls} is-tbd"><span class="match-team">${escapeHtml(side.placeholder)}</span></div>`;
  }

  const team = side.team;
  const swatch = `<span class="swatch" style="background:${team.color}" aria-hidden="true"></span>`;
  const link = `<a class="match-team" href="#team/${encodeURIComponent(team.id)}">${escapeHtml(team.name)}</a>`;
  return `<div class="${cls}">${position === "home" ? link + swatch : swatch + link}</div>`;
}

/* =========================================================
   Zitate und Team-Ansicht
   ========================================================= */
function dayIndex() {
  const now = new Date();
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

function renderDailyQuote() {
  const figure = $("#dailyQuote");
  if (!figure) return;

  const teams = state.teams.filter(team => (TEAM_QUOTES[team.id] || []).length);
  if (!teams.length) {
    figure.hidden = true;
    return;
  }

  const day = dayIndex();
  const team = teams[day % teams.length];
  const quotes = TEAM_QUOTES[team.id];
  const text = quotes[day % quotes.length];

  $("#dailyQuoteText").textContent = `„${text}“`;
  $("#dailyQuoteBy").innerHTML =
    `<span class="swatch" style="background:${team.color}" aria-hidden="true"></span>` +
    `<span>${escapeHtml(team.name)}</span>`;
  figure.hidden = false;
}

function teamQuote(teamId) {
  const quotes = TEAM_QUOTES[teamId] || [];
  if (!quotes.length) return "";
  return quotes[dayIndex() % quotes.length];
}

function renderTeam() {
  if (state.tab !== "team" || !state.teamId) return;

  const host = $("#teamHero");
  const gamesHost = $("#teamGames");
  const body = $("#teamBody");
  const team = state.teams.find(candidate => candidate.id === state.teamId);

  if (!team) {
    body.hidden = true;
    host.style.removeProperty("--team");
    host.innerHTML = `
      <a class="back-link" href="#tabelle">&larr; Tabelle</a>
      <h1 id="title-team" class="team-missing-title">Team nicht gefunden</h1>
      <p class="empty-note">Dieses Team steht nicht in der Teamliste.</p>
    `;
    gamesHost.innerHTML = "";
    $("#teamGameMeta").textContent = "";
    return;
  }

  body.hidden = false;
  host.style.setProperty("--team", team.color);

  const standings = computeStandings();
  const rank = standings.findIndex(row => row.team.id === team.id);
  const row = standings[rank] || { played: 0, wins: 0, losses: 0, diff: 0 };
  const quote = teamQuote(team.id);
  const resolved = resolvePlayoffs();
  const placement = playoffPlacements(resolved).find(entry => entry.team && entry.team.id === team.id);
  const playoffGames = resolved.filter(match =>
    (match.home.team && match.home.team.id === team.id) ||
    (match.away.team && match.away.team.id === team.id)
  );

  host.innerHTML = `
    <a class="back-link" href="#tabelle">&larr; Tabelle</a>
    <div class="team-title">
      <span class="swatch swatch-lg" style="background:${team.color}" aria-hidden="true"></span>
      <h1 id="title-team">${escapeHtml(team.name)}</h1>
      <span class="team-code">${escapeHtml(team.short)}</span>
    </div>
    <dl class="team-facts">
      <div><dt>Platz Vorrunde</dt><dd>${rank >= 0 ? rank + 1 : "–"}</dd></div>
      <div><dt>Bilanz</dt><dd>${row.wins}–${row.losses}</dd></div>
      <div><dt>Diff</dt><dd class="${row.diff > 0 ? "plus" : row.diff < 0 ? "minus" : ""}">${formatDiff(row.diff)}</dd></div>
      <div><dt>Endplatz</dt><dd>${placement ? placement.place : "–"}</dd></div>
    </dl>
    ${quote ? `<figure class="team-quote"><blockquote>„${escapeHtml(quote)}“</blockquote></figure>` : ""}
  `;

  const matches = state.matches
    .filter(match => match.home === team.id || match.away === team.id)
    .sort((a, b) => (a.round || 0) - (b.round || 0) || compareMatches(a, b));

  const finished = matches.filter(match =>
    match.status === "finished" && match.homeScore !== null && match.awayScore !== null
  ).length + playoffGames.filter(match => match.hasScore).length;
  const total = matches.length + playoffGames.length;

  $("#teamGameMeta").textContent = total ? `${total} Spiele · ${finished} gespielt` : "";

  if (!total) {
    gamesHost.innerHTML = `<p class="empty-note">Für dieses Team sind noch keine Spiele eingetragen.</p>`;
    return;
  }

  const rounds = new Map();
  matches.forEach(match => {
    if (!rounds.has(match.round)) rounds.set(match.round, []);
    rounds.get(match.round).push(match);
  });

  const playoffHtml = playoffGames.length ? `
    <section class="team-round is-playoff">
      <div class="team-round-head">
        <h3>Playoffs</h3>
        <span>${playoffGames.length} ${playoffGames.length === 1 ? "Spiel" : "Spiele"}</span>
      </div>
      <div class="match-grid">${playoffGames.map(playoffMatchRow).join("")}</div>
    </section>
  ` : "";

  gamesHost.innerHTML = playoffHtml + [...rounds.entries()].reverse().map(([round, roundMatches]) => `
    <section class="team-round">
      <div class="team-round-head">
        <h3>${round > 0 ? `Spieltag ${round}` : "Ohne Spieltag"}</h3>
        <span>${roundMatches.length} ${roundMatches.length === 1 ? "Spiel" : "Spiele"}</span>
      </div>
      <div class="match-grid">${roundMatches.map(match => matchRow(match)).join("")}</div>
    </section>
  `).join("");
}

/* ---------- Modus & Teams ---------- */
function renderModus() {
  const settings = state.settings;
  const playoffDates = PLAYOFF_DAYS.map(day => formatDayShort(day.date)).filter(Boolean).join(" und ");
  const facts = [
    ["Format", settings.modus_1],
    ["Spielzeit", settings.modus_2],
    ["Stallcount", settings.stallcount],
    ["Timeouts", settings.timeouts],
    ["Cap", settings.cap_mode],
    ["Start", settings.start_time ? `${settings.start_time} Uhr` : ""],
    ["Spiel 1", timeRange(settings.spiel_1_start, settings.spiel_1_ende)],
    ["Spiel 2", timeRange(settings.spiel_2_start, settings.spiel_2_ende)],
    ["Playoffs", state.playoffs.length ? "8 Teams · K.-o. · Plätze 1–8" : ""],
    ["Playoff-Termine", playoffDates]
  ].filter(([, value]) => clean(value));

  $("#modeMeta").textContent = settings.season ? `Saison ${settings.season}` : "";

  $("#modeFacts").innerHTML = facts.map(([label, value]) => `
    <div class="fact">
      <dt>${escapeHtml(label)}</dt>
      <dd>${escapeHtml(value)}</dd>
    </div>
  `).join("");

  const note = clean(settings.format_note);
  $("#formatNote").textContent = note;
  $("#formatNote").hidden = !note;

  $("#teamCount").textContent = state.teams.length ? `${state.teams.length} Teams` : "";

  if (!state.teams.length) {
    $("#teamGrid").innerHTML = emptyState("Noch keine Teams hinterlegt", "Sobald die Teams eingetragen sind, erscheinen sie hier.");
    return;
  }

  $("#teamGrid").innerHTML = state.teams.map(teamCard).join("");
}

function teamCard(team) {
  const roster = state.players
    .filter(player => player.teamId === team.id)
    .sort((a, b) =>
      a.sort - b.sort ||
      a.name.localeCompare(b.name, "de", { sensitivity: "base" })
    );

  let rosterHtml = "";
  if (roster.length) {
    rosterHtml = `
      <ul class="roster">
        ${roster.map(player => `
          <li>
            <span>${escapeHtml(player.name)}</span>
            <span class="role">${escapeHtml(player.role)}</span>
          </li>
        `).join("")}
      </ul>
    `;
  } else if (state.players.length) {
    rosterHtml = `<p class="roster-empty">Kein Kader hinterlegt</p>`;
  }

  return `
    <article class="team-card" style="--team:${team.color}">
      <a class="team-head" href="#team/${encodeURIComponent(team.id)}">
        <span class="swatch" style="background:${team.color}" aria-hidden="true"></span>
        <h3>${escapeHtml(team.name)}</h3>
        <span class="team-code">${escapeHtml(team.short)}</span>
      </a>
      ${rosterHtml}
    </article>
  `;
}

function emptyState(title, text) {
  return `
    <div class="empty-state">
      <p class="empty-title">${escapeHtml(title)}</p>
      <p>${escapeHtml(text)}</p>
    </div>
  `;
}

function renderFooter() {
  const labels = {
    live: "Live",
    local: "Aktuell",
    demo: "Letzter Stand",
    error: "Keine Daten"
  };

  $("#dataStatus").textContent = labels[state.status] || "Aktuell";
  $("#statusDot").className = `dot ${state.status}`;
  $("#updatedAt").textContent = state.updatedAt ? `Aktualisiert ${formatTime(state.updatedAt)} Uhr` : "";
  $("#footerBrand").textContent = state.settings.league_name || "TVE Fall League";
}

/* =========================================================
   Ereignisse
   ========================================================= */
function handleRoundClick(event) {
  const button = event.target.closest("button[data-round]");
  if (!button) return;

  const round = Number(button.dataset.round);
  if (!Number.isFinite(round) || round === state.round) return;

  state.round = round;
  state.roundTouched = true;
  renderSpieltage();

  const selected = $(`#roundChips button[data-round="${round}"]`);
  if (selected) selected.focus({ preventScroll: true });
}

function handleStandingsClick(event) {
  const row = event.target.closest("tr[data-team]");
  if (!row || event.target.closest("a")) return;
  location.hash = `#team/${encodeURIComponent(row.dataset.team)}`;
}

function scheduleAutoRefresh() {
  if (!CONFIG.autoRefreshMinutes || !isHttp(CONFIG.matchesUrl)) return;

  setInterval(() => {
    if (!document.hidden && !state.loading) loadData();
  }, CONFIG.autoRefreshMinutes * 60 * 1000);
}

/* =========================================================
   MVP-Video-Hinweis, Modal & Counter
   ========================================================= */
function setupMvpFeature() {
  const modal = $("#mvpModal");
  const video = $("#mvpVideo");
  const toast = $("#mvpToast");
  const toastClose = $("#mvpToastClose");
  const modalClose = $("#mvpModalClose");
  const banner = $("#mvpBanner");
  const counterEl = $("#mvpCounter");
  if (!modal || !video) return;

  const TOAST_KEY = "tve_mvp_toast_seen";
  const SEEN_KEY = "tve_mvp_seen_v1";
  const COUNTER_BASE = "https://countapi.mileshilliard.com/api/v1";
  const COUNTER_KEY = "tve-fall-league-2026-mvp-live";
  let lastTrigger = null;
  let currentCount = null;
  let videoWarmed = false;

  function warmVideo() {
    if (videoWarmed || hasSeenMvp()) return;
    videoWarmed = true;
    video.preload = "auto";
    if (video.readyState === 0) {
      video.load();
    }
  }

  function hasSeenMvp() {
    try {
      return localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      return false;
    }
  }

  function markSeenMvp() {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Ignore storage errors in private browsing.
    }
  }

  function applySeenState() {
    if (toast) toast.hidden = true;
    if (banner) banner.hidden = true;
  }

  function renderMvpCounter(value) {
    if (!counterEl || !Number.isFinite(value)) return;
    currentCount = Math.max(0, Math.floor(value));
    counterEl.textContent = `MVPs gefunden: ${currentCount}`;
    counterEl.hidden = false;
  }

  async function loadMvpCounter() {
    if (!counterEl) return;
    try {
      const res = await fetch(`${COUNTER_BASE}/get/${encodeURIComponent(COUNTER_KEY)}`, {
        cache: "no-store"
      });
      if (res.status === 404) {
        renderMvpCounter(0);
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      const val = Number(data && data.value);
      if (Number.isFinite(val)) renderMvpCounter(val);
    } catch {
      // Offline or blocked: keep footer clean.
    }
  }

  async function recordMvpClick() {
    if (currentCount !== null) {
      renderMvpCounter(currentCount + 1);
    }

    try {
      const res = await fetch(`${COUNTER_BASE}/hit/${encodeURIComponent(COUNTER_KEY)}`, {
        cache: "no-store"
      });
      if (!res.ok) return;
      const data = await res.json();
      const val = Number(data && data.value);
      if (Number.isFinite(val)) renderMvpCounter(val);
    } catch {
      // Ignore network errors so video playback is never affected.
    }
  }

  function dismissToast() {
    if (!toast) return;
    toast.hidden = true;
    try {
      sessionStorage.setItem(TOAST_KEY, "1");
    } catch {
      // Ignore storage errors in private browsing.
    }
  }

  function openMvpModal(trigger) {
    if (hasSeenMvp()) {
      applySeenState();
      return;
    }

    lastTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("has-modal");
    if (video.currentTime > 0.1) video.currentTime = 0;
    if (video.muted) video.muted = false;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Leave native controls visible if the browser blocks playback.
      });
    }

    markSeenMvp();
    dismissToast();
    applySeenState();
    setTimeout(recordMvpClick, 400);

    if (modalClose) modalClose.focus({ preventScroll: true });
  }

  function closeMvpModal() {
    if (modal.hidden) return;
    video.pause();
    video.currentTime = 0;
    modal.hidden = true;
    document.body.classList.remove("has-modal");
    if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger) && !lastTrigger.hidden) {
      lastTrigger.focus({ preventScroll: true });
    }
    lastTrigger = null;
  }

  $$("[data-mvp-open]").forEach(btn => {
    btn.addEventListener("pointerdown", warmVideo, { passive: true });
    btn.addEventListener("touchstart", warmVideo, { passive: true });
    btn.addEventListener("click", () => openMvpModal(btn));
  });

  $$("[data-mvp-close]").forEach(el => {
    el.addEventListener("click", closeMvpModal);
  });

  if (toastClose) {
    toastClose.addEventListener("click", dismissToast);
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) {
      closeMvpModal();
    }
  });

  video.addEventListener("timeupdate", () => {
    if (video.currentTime >= 60) {
      video.pause();
    }
  });

  loadMvpCounter();

  if (hasSeenMvp()) {
    applySeenState();
    return;
  }

  setTimeout(warmVideo, 400);

  if (toast) {
    let seen = false;
    try {
      seen = sessionStorage.getItem(TOAST_KEY) === "1";
    } catch {
      seen = false;
    }
    if (!seen) {
      setTimeout(() => {
        if (modal.hidden && !hasSeenMvp()) toast.hidden = false;
      }, 2200);
    }
  }
}

function init() {
  $("#refreshBtn").addEventListener("click", () => loadData());
  $("#roundChips").addEventListener("click", handleRoundClick);
  $("#standings").addEventListener("click", handleStandingsClick);
  setupMvpFeature();

  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo(0, 0);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden || !CONFIG.autoRefreshMinutes || !isHttp(CONFIG.matchesUrl) || !state.updatedAt) return;
    const age = Date.now() - state.updatedAt.getTime();
    if (age > CONFIG.autoRefreshMinutes * 60 * 1000) loadData();
  });

  loadData().then(scheduleAutoRefresh);
}

init();
