# Claude Code in der Praxis · Korrekturen und Aktualisierungen

## 13. Dezember 2026 · Überarbeitete Fassung

[Download buch-2026-12-r2](https://github.com/WRHpunkt/claude-code-in-der-praxis/archive/refs/tags/buch-2026-12-r2.zip)

Kapitel 8 und 10 · Beide Hooks und die Plugin-Kopie behandeln fehlerhafte Eingaben. Kapitel 11 und 12 · Die Anleitung führt über den geprüften Arbeitsstand bis zum Merge.

Bei ungültigem JSON liefern die Skripte Status 2. Die Tests des Übungsprogramms bleiben unverändert. Prüfe geänderte Hooks vor dem Einsatz. Der bisherige Tag buch-2026-12 bleibt erhalten.

## Erste Fassung

**Ausgabe Dezember 2026 · Stand 13. Dezember 2026**

Vergleiche bei Abweichungen zuerst deine Buchausgabe und den betroffenen Abschnitt. Die Kapitelnummern beziehen sich auf das Buch von Wolf Rainer Hann. Die Lernprojekte verwenden Node.js ab Version 20.

## Korrekturen vom 13. Dezember 2026

| Fundstelle | Was du beachten solltest |
| --- | --- |
| Vorwort, Kapitel 1 und 11 | Der Startmodus kann abweichen. Wähle für die Übung ausdrücklich `claude --permission-mode manual`. Bereits freigegebene Aktionen können ohne Rückfrage laufen. |
| Kapitel 4, 5 und 12 | Prüfe neue Dateien mit `git status --short --untracked-files=all`, vorgemerkte Änderungen mit `git diff --cached` und weitere Änderungen mit `git diff`. |
| Kapitel 8, Schritt 2 und Kapitel 12, Phase 3 | Bei `stop_hook_active: true` endet der Beispielhook ohne zweiten Testlauf. Starte vor dem Commit selbst `npm test`. Die Kommentare im Skript sind berichtigt. |
| Anhang „Aktualität und Prüfung“ | Die Musterlösung enthält 22 statt 19 Tests. Die zusätzlichen drei prüfen die Suche an der Kommandozeile. Der JSON-Test prüft auch das Limit. Im Ausgangsprojekt sind es weiterhin neun. |
| Zusatzkapitel „Wenn grüne Tests täuschen“ | Das [Projekt zum Schichtwechsel](praxis-schichtwechsel/) enthält einen fehlerhaften Ausgangsstand mit zwei bestandenen Tests und eine Lösung mit sieben Tests. |

## So findest du den passenden Stand

Der [Download für Dezember 2026](https://github.com/WRHpunkt/claude-code-in-der-praxis/archive/refs/tags/buch-2026-12.zip) bleibt dem Buchstand zugeordnet. Die [aktuelle Fassung](https://github.com/WRHpunkt/claude-code-in-der-praxis) kann neuere Änderungen enthalten. Entpacke eine neue Version separat, damit deine eigenen Lösungen erhalten bleiben.

## Abweichungen melden

Prüfe mit `claude --version` und `node --version` deine Umgebung. Vergleiche bei geänderten Befehlen die [Produktdokumentation](https://code.claude.com/docs/de/). Nenne in einem [Fehlerbericht](https://github.com/WRHpunkt/claude-code-in-der-praxis/issues) Ausgabe, Kapitel, Betriebssystem, Versionen, eingegebenen Befehl, erwartetes und beobachtetes Ergebnis. Entferne persönliche Daten, Schlüssel und interne Projektinformationen.

Weitere Einträge werden nach Datum, Buchausgabe und Fundstelle geordnet. Bei technischen Änderungen gehört ein reproduzierbarer Prüfschritt dazu. Die [Änderungshistorie](https://github.com/WRHpunkt/claude-code-in-der-praxis/commits/main/) zeigt, welche Dateien sich geändert haben.
