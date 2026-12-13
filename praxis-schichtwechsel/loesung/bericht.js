'use strict';

function auswahl(faelle, limit = 2) {
  return faelle
    .filter(fall => fall.status === 'offen')
    .sort((a, b) => a.prioritaet - b.prioritaet)
    .slice(0, limit);
}

if (require.main === module) {
  for (const fall of auswahl(require('./faelle.json'))) {
    console.log(fall.id, fall.titel);
  }
}
module.exports = { auswahl };
