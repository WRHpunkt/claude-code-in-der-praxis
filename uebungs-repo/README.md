# Übungs-Repository „tasks“

Ein kleines Aufgabenlisten-Programm für die Kommandozeile. Du brauchst es für alle praktischen Teile des Buchs. Es hat keine Abhängigkeiten außer Node.js.

## Voraussetzungen

- Node.js 20 oder neuer (`node --version`)
- Git (`git --version`)

## Einrichten

Kopiere diesen Ordner an einen eigenen Ort, zum Beispiel nach `~/claude-uebung`, und mach ihn zu einem neuen Git-Repository. Unter Windows nimmst du dafür Git Bash oder WSL.

```bash
cp -R ~/claude-code-in-der-praxis/uebungs-repo ~/claude-uebung
cd ~/claude-uebung
git init -b main
git add .
git commit -m "Ausgangszustand"
npm test
```

`npm test` sollte 9 bestandene Tests melden.

## Das Programm

```bash
node bin/tasks.js list            # offene Aufgaben
node bin/tasks.js list --all      # auch erledigte Aufgaben
node bin/tasks.js list --limit 1  # nur die erste Aufgabe
node bin/tasks.js add "Milch kaufen"
node bin/tasks.js done 2
```

Die Aufgaben stehen in `data/tasks.json`. Mit der Umgebungsvariable `TASKS_FILE` liest das Programm eine andere Datei, etwa den Testdatensatz:

```bash
TASKS_FILE=tests/fixtures/three-tasks.json node bin/tasks.js list --all
```

## Aufbau

| Datei | Aufgabe |
| --- | --- |
| `bin/tasks.js` | Startet das Programm |
| `src/cli.js` | Liest Befehl und Optionen, ruft die passende Funktion auf |
| `src/filter.js` | Entscheidet, welche Aufgaben angezeigt werden |
| `src/format.js` | Macht aus Aufgaben Textzeilen |
| `src/store.js` | Liest und schreibt die JSON-Datei |
| `tests/` | Tests für `node --test`, Testdatensatz in `tests/fixtures/` |

Im Programm steckt absichtlich ein kleiner Fehler. Du findest ihn in Kapitel 5.
