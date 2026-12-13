# Schichtwechsel im Support

Alle Fälle sind erfunden. Du brauchst Node.js ab Version 20. Es gibt keine Pakete zu installieren.

Kopiere nur den Ordner `start` an einen freien Ort. Öffne das Terminal in deiner Kopie und führe `node bericht.js` und `node --test bericht.test.js` aus. Die zwei vorhandenen Tests bestehen trotz eines fachlichen Fehlers.

## Auftrag der Schichtleitung

Zeige höchstens zwei Fälle, an denen die nächste Schicht sofort arbeiten kann. Nur der Status `offen` zählt. Priorität 1 ist am dringendsten. Bei Gleichstand gilt die Reihenfolge der Eingabe. Verändere die Eingabedaten nicht.

Bestimme die beiden IDs auf Papier. Schreibe einen Test mit genau diesen IDs in der richtigen Reihenfolge. Prüfe, ob er am erwarteten Unterschied scheitert. Korrigiere erst dann die Auswahl. Was passiert bei fünf freien Plätzen?

## Auflösung

Im Ordner `loesung` liefern dieselben Befehle T-45 und T-44 sowie sieben bestandene Tests. Bei fünf Plätzen kommt T-41 hinzu. T-43 wartet auf Rückmeldung und gehört in keine dieser Listen.
