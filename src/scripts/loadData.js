const fs = require('fs');
const Parser = require('papaparse');

const csv = fs.readFileSync('./data-to-visualize/Electric_Vehicle_Population_Data.csv', 'utf8');
const result = Parser.parse(csv, { header: true });

console.log(`Parsed rows (excluding header): ${result.data.length}`);
