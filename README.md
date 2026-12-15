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

Für die Beispiele im Buch verwende den [festen ZIP-Download zur Buchausgabe](https://github.com/WRHpunkt/claude-code-in-der-praxis/archive/refs/tags/buch-2026-12-r4.zip). Entpacke die Datei im Benutzerordner und benenne den entpackten Ordner in `claude-code-in-der-praxis` um.

## Loslegen

Verwende einen freien Zielordner. Kopiere `uebungs-repo/` an einen eigenen Ort und mach daraus ein neues Git-Repository. Unter Windows nimmst du dafür Git Bash oder WSL.

```bash
cp -R ~/claude-code-in-der-praxis/uebungs-repo ~/claude-uebung
cd ~/claude-uebung
git init -b main
git config --get user.name
git config --get user.email
```

Git speichert Name und E-Mail-Adresse in jedem Commit. Fehlt eine Angabe oder möchtest du für die Übung andere Daten verwenden, ersetze die Beispiele und setze beide Werte nur für dieses Repository. Bei einem späteren Upload werden sie Teil der veröffentlichten Historie.

```bash
git config --local user.name "Erika Beispiel"
git config --local user.email "erika@example.org"
```

Sind beide Angaben richtig, erstelle den ersten Commit. Falls Git zuvor „Author identity unknown“ gemeldet hat, wiederhole nach der Korrektur den Commit. Prüfe mit `git log`, ob „Ausgangszustand“ erscheint, bevor du weiterarbeitest.

```bash
git add -- .gitignore README.md bin data package.json src tests
git diff --cached --stat
git commit -m "Ausgangszustand"
git log -1 --oneline
npm test
```

`npm test` meldet 9 bestandene Tests. Alles Weitere steht in Kapitel 1 des Buchs.

## Voraussetzungen

- Node.js 20 oder neuer, Git
- ein Zugang zu Claude Code, siehe die Schnellstart-Anleitung unter https://code.claude.com/docs/de/quickstart

Schau in die Musterlösung erst, wenn du ein Kapitel selbst versucht hast.

## Lizenz

Das Begleitmaterial in diesem Repository steht unter der MIT-Lizenz, siehe `LICENSE`. Der Buchtext selbst ist nicht Teil dieses Repositorys.
