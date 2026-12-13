# Claude Code in der Praxis

Begleitmaterial zur **1. Auflage** des Selbstlernbuchs von Wolf Rainer Hann.

[Korrekturen und Aktualisierungen](AKTUALISIERUNGEN.md) · [Fehler melden](https://github.com/WRHpunkt/claude-code-in-der-praxis/issues)

| Ordner | Inhalt |
| --- | --- |
| `uebungs-repo/` | das Aufgabenlisten-Programm, mit dem du im ganzen Buch arbeitest |
| `uebungs-repo-loesung/` | die Musterlösung nach allen Kapiteln |
| `Uebungen/` | elf interaktive Übungen als HTML-Dateien, offline im Browser zu öffnen |
| [praxis-schichtwechsel](praxis-schichtwechsel/) | Zweites Praxisprojekt mit Ausgangsstand und Lösung |

## Herunterladen

Mit Git:

```bash
cd ~
git clone https://github.com/WRHpunkt/claude-code-in-der-praxis.git
```

Für den ZIP-Download oben auf **Code → Download ZIP** klicken, die Datei im Benutzerordner entpacken und den Ordner in `claude-code-in-der-praxis` umbenennen.

## Loslegen

Verwende einen freien Zielordner. Kopiere `uebungs-repo/` an einen eigenen Ort und mach daraus ein neues Git-Repository. Unter Windows nimmst du dafür Git Bash oder WSL.

```bash
cp -R ~/claude-code-in-der-praxis/uebungs-repo ~/claude-uebung
cd ~/claude-uebung
git init -b main
git add -- .gitignore README.md bin data package.json src tests
git commit -m "Ausgangszustand"
npm test
```

`npm test` meldet 9 bestandene Tests. Alles Weitere steht in Kapitel 1 des Buchs.

## Voraussetzungen

- Node.js 20 oder neuer, Git
- ein Zugang zu Claude Code, siehe die Schnellstart-Anleitung unter https://code.claude.com/docs/de/quickstart

Schau in die Musterlösung erst, wenn du ein Kapitel selbst versucht hast.

## Lizenz

Das Begleitmaterial in diesem Repository steht unter der MIT-Lizenz, siehe `LICENSE`. Der Buchtext selbst ist nicht Teil dieses Repositorys.
