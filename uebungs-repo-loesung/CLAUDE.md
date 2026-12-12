# Commands
- Run all tests: npm test
- Run one test file: node --test tests/filter.test.js
- Try the program on the fixture: TASKS_FILE=tests/fixtures/three-tasks.json node bin/tasks.js list --all

# Conventions
- Program output, code and test names stay in English.
- New list options are parsed in parseListOptions (src/cli.js) and get a test in tests/.
- Plain text output of "tasks list" must not change when a new option is added.

# Gotchas
- data/tasks.json is real personal data. Never use it in tests; use a copy and TASKS_FILE.
