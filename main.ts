const { mkdirSync, writeFileSync } = require('node:fs');

const entry = 'I missed standup because my Roomba swallowed my AirPod and gave my update from under the couch; management called it my most grounded work.';
mkdirSync('/output', {recursive:true});
writeFileSync('/output/entry.txt', entry);
console.log(entry.length);
