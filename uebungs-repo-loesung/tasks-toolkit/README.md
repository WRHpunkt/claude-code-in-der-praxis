# tasks-toolkit

Übungs-Plugin aus dem Claude-Code-Buch. Es bringt zwei Dinge mit:

- den Skill `/tasks-toolkit:review-handoff`, der aus dem Git-Diff und den in der Sitzung sichtbaren Testausgaben eine nur lesende Übergabe zur Prüfung schreibt;
- einen `PreToolUse`-Hook, der Änderungen an `data/tasks.json` und `tests/fixtures/` blockiert und Claude rät, mit einer Kopie und `TASKS_FILE` zu arbeiten.

Testen: `claude --plugin-dir ./tasks-toolkit` im Übungs-Repo. Voraussetzung ist Node.js 20 oder neuer.
