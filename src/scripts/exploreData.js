    const fs = require('fs');
const Parser = require('papaparse');
const _ = require('lodash');

const csv = fs.readFileSync('./data-to-visualize/Electric_Vehicle_Population_Data.csv', 'utf8');
const { data } = Parser.parse(csv, { header: true });

// Total rows
console.log('Total rows:', data.length);

// Unique states
const states = _(data).map('State').uniq().value();
console.log('States covered:', states.length);

// Top 5 vehicle makes
const topMakes = _(data)
  .countBy('Make')
  .toPairs()
  .sortBy(([, count]) => -count)
  .slice(0, 5)
  .value();
console.log('Top 5 Makes:', topMakes);
