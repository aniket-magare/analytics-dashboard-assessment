// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
// function App() {
//   return (
//     <div className="p-6">
//       <h1 className="text-4xl text-purple-600">Tailwind Is Now Working!</h1>
//     </div>
//   )
// }

// export default App
// src/App.js


// 
// import React from "react";
// import Layout from "./components/Layout";

// function App() {
//   return (
//     <Layout>
//       {/* Page content will go here */}
//     </Layout>
//   );
// }

// export default App;


// src/App.js
import React from 'react';
import Layout from './components/Layout';
//import ChartStub from './components/ChartStub'; // for test
import EVSummaryCards from './components/EVSummaryCards';
import EVLineChart from './components/EVLineChart';
// import ModelYearChart from './components/ModelYearChart';
import ModelYearChart from './components/ModelYearChart';
import ChartStub from './components/ChartStub'
import CafvCharts from "./components/cafvcharts";
//import DashboardGrid from "./components/DashboardGrid";
import RangeChart from "./components/rangeChart"
import UtilityChart from './components/UtilityChart';


function App() {
  return (
    <Layout>
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <EVSummaryCards/>
     {/* {<ChartStub /> } */}
      <EVLineChart/>
      <ModelYearChart/>
      <CafvCharts />
      <RangeChart />
      <UtilityChart />

      </div>

    </Layout>
  );
}

export default App;


