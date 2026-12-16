---
name: review-handoff
description: Bereitet aus dem Diff und beobachteten Testbelegen eine nur lesende Übergabe zur Prüfung vor.
disable-model-invocation: true
---

Untersuche den Git-Status sowie die vorgemerkten und nicht
vorgemerkten Diffs mit nur lesenden Befehlen. Nenne den
untersuchten Umfang. Bearbeite keine Dateien, merke nichts vor,
committe nicht und führe keine Tests aus.

Vergleiche mit dem Commit oder Branch "$ARGUMENTS". Ist nichts
angegeben, vergleiche mit HEAD. Nenne den tatsächlich benutzten
Vergleichspunkt in der ersten Zeile.

Verwende diese Überschriften in dieser Reihenfolge:

### Was sich geändert hat
Fasse die im Diff sichtbaren Verhaltensänderungen zusammen und
nenne die betroffenen Dateien. Liste nicht versionierte Pfade
getrennt auf, wenn ihr Inhalt nicht untersucht wurde.

### Tests und beobachtete Ergebnisse
Kopiere jeden genauen Testbefehl aus der verfügbaren
Sitzungsausgabe und nenne sein beobachtetes Ergebnis, mit
Exit-Status, falls sichtbar. Gibt es keine Testausgabe, sag das.
Trenne Ergebnisse, die Personen gemeldet haben, von direkt
beobachteter Ausgabe. Schließe nie aus einer Testdatei oder einem
in der Dokumentation genannten Befehl auf ein Bestehen.

### Fehlende Belege
Benenne Verhalten, das die verfügbaren Belege nicht bestätigen.
Unterscheide einen beobachteten Fehler von einem unbekannten
Ergebnis.
