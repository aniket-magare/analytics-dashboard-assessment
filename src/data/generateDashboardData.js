    // const fs = require('fs');
    // const csv = require('csv-parser');

    // const inputFile = './src/data/Electric_Vehicle_Population_Data.csv';

    // const outputDir = '../dashboard-client/src/data/'; // Where JSON files will go

    // const modelYearCount = {};
    // const makeModelCount = {};
    // const cafvStatusCount = {};
    // const electricRangeData = [];
    // const utilityCount = {};
    // const locationData = [];

    // fs.createReadStream(inputFile)
    // .pipe(csv())
    // .on('data', (row) => {
    //     const year = row['Model Year'];
    //     const make = row['Make'];
    //     const model = row['Model'];
    //     const cafv = row['Clean Alternative Fuel Vehicle (CAFV) Eligibility'];
    //     const range = parseInt(row['Electric Range']);
    //     const utility = row['Electric Utility'];
    //     const location = row['Vehicle Location'];

    //     // Model Year Distribution
    //     modelYearCount[year] = (modelYearCount[year] || 0) + 1;

    //     // Make & Model Popularity
    //     const makeModelKey = `${make} ${model}`;
    //     makeModelCount[makeModelKey] = (makeModelCount[makeModelKey] || 0) + 1;

    //     // CAFV Eligibility Breakdown
    //     cafvStatusCount[cafv] = (cafvStatusCount[cafv] || 0) + 1;

    //     // Electric Range
    //     if (!isNaN(range)) {
    //     electricRangeData.push({ make, model, range });
    //     }

    //     // Utility Distribution
    //     utilityCount[utility] = (utilityCount[utility] || 0) + 1;

    //     // Location Parsing
    //     if (location.startsWith('POINT')) {
    //     const match = location.match(/POINT \((-?\d+\.\d+) (-?\d+\.\d+)\)/);
    //     if (match) {
    //         locationData.push({
    //         lat: parseFloat(match[2]),
    //         lng: parseFloat(match[1]),
    //         make,
    //         model,
    //         year,
    //         });
    //     }
    //     }
    // })
    // .on('end', () => {
    //     // Write JSON files
    //     // Convert modelYearCount object → sorted array of { year, count }  
    //     const modelYearData = Object.entries(modelYearCount)
    //     .map(([year, count]) => ({ year: Number(year), count }))
    //     .sort((a, b) => a.year - b.year);
    //     fs.writeFileSync(`${outputDir}modelYearData.json`, JSON.stringify(modelYearData, null, 2));
    //     fs.writeFileSync(`${outputDir}makeModelData.json`, JSON.stringify(makeModelCount, null, 2));
    //     fs.writeFileSync(`${outputDir}cafvData.json`, JSON.stringify(cafvStatusCount, null, 2));
    //     fs.writeFileSync(`${outputDir}rangeData.json`, JSON.stringify(electricRangeData, null, 2));
    //     fs.writeFileSync(`${outputDir}utilityData.json`, JSON.stringify(utilityCount, null, 2));
    //     fs.writeFileSync(`${outputDir}locationData.json`, JSON.stringify(locationData, null, 2));

    //     console.log('✅ Dashboard data generated successfully.');
    // });


// new code errosfixed
// 
//3rd code for better 
const fs = require('fs');
const csv = require('csv-parser');

const inputFile = './src/data/Electric_Vehicle_Population_Data.csv';
const outputDir = '../dashboard-client/src/data/'; // Where JSON files will go

const modelYearCount = {};
const makeModelCount = {};
const cafvStatusCount = {};
const electricRangeData = [];
const utilityCount = {};
const locationData = [];

fs.createReadStream(inputFile)
  .pipe(csv())
  .on('data', (row) => {
    const year = row['Model Year'];
    const make = row['Make'];
    const model = row['Model'];
    const cafv = row['Clean Alternative Fuel Vehicle (CAFV) Eligibility'];
    const range = parseInt(row['Electric Range']);
    const utility = row['Electric Utility'];
    const location = row['Vehicle Location'];

    // Model Year Distribution
    modelYearCount[year] = (modelYearCount[year] || 0) + 1;

    // Make & Model Popularity
    const makeModelKey = `${make} ${model}`;
    makeModelCount[makeModelKey] = (makeModelCount[makeModelKey] || 0) + 1;

    // CAFV Eligibility Breakdown
    cafvStatusCount[cafv] = (cafvStatusCount[cafv] || 0) + 1;

    // Electric Range
    if (!isNaN(range)) {
      electricRangeData.push({ make, model, range });
    }

    // Utility Distribution
    utilityCount[utility] = (utilityCount[utility] || 0) + 1;

    // Location Parsing
    if (location.startsWith('POINT')) {
      const match = location.match(/POINT \((-?\d+\.\d+) (-?\d+\.\d+)\)/);
      if (match) {
        locationData.push({
          lat: parseFloat(match[2]),
          lng: parseFloat(match[1]),
          make,
          model,
          year,
        });
      }
    }
  })
  .on('end', () => {
    // Convert modelYearCount → sorted array
    const modelYearData = Object.entries(modelYearCount)
      .map(([year, count]) => ({ year: Number(year), count }))
      .sort((a, b) => a.year - b.year);

    // Convert makeModelCount → sorted array
    const makeModelData = Object.entries(makeModelCount)
      .map(([makeModel, count]) => {
        const [make, ...modelParts] = makeModel.split(' ');
        return { make, model: modelParts.join(' '), count };
      })
      .sort((a, b) => b.count - a.count); // sort by popularity

    // Bucket electric ranges into groups
    const rangeBuckets = [
      { label: '0-50', min: 0, max: 50 },
      { label: '51-100', min: 51, max: 100 },
      { label: '101-150', min: 101, max: 150 },
      { label: '151-200', min: 151, max: 200 },
      { label: '201+', min: 201, max: Infinity }
    ];

    const rangeDataBuckets = rangeBuckets.map(bucket => {
      const count = electricRangeData.filter(
        car => car.range >= bucket.min && car.range <= bucket.max
      ).length;
      return { rangeBracket: bucket.label, count };
    });

    // Write JSON files
    fs.writeFileSync(`${outputDir}modelYearData.json`, JSON.stringify(modelYearData, null, 2));
    fs.writeFileSync(`${outputDir}makeModelData.json`, JSON.stringify(makeModelData, null, 2));
    fs.writeFileSync(`${outputDir}cafvData.json`, JSON.stringify(cafvStatusCount, null, 2));
    fs.writeFileSync(`${outputDir}rangeData.json`, JSON.stringify(rangeDataBuckets, null, 2));
    fs.writeFileSync(`${outputDir}utilityData.json`, JSON.stringify(utilityCount, null, 2));
    fs.writeFileSync(`${outputDir}locationData.json`, JSON.stringify(locationData, null, 2));

    console.log('✅ Dashboard data generated successfully.');
  });
