// import React from 'react';
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   LabelList
// } from 'recharts';
// import rawData from '../data/utilityData.json';

// // Step 1: Aggregate counts per unique utility
// const utilityCounts = {};
// Object.entries(rawData).forEach(([key, count]) => {
//   // Split on either "||" or single "|"
//   const utilities = key.split(/\|\|?/)
//     .map(u => u.trim())
//     .filter(Boolean); // remove empty strings

//   utilities.forEach(utility => {
//     utilityCounts[utility] = (utilityCounts[utility] || 0) + count;
//   });
// });

// // Step 2: Calculate total and percentages
// const total = Object.values(utilityCounts).reduce((sum, val) => sum + val, 0);

// const chartData = Object.entries(utilityCounts).map(([utilityType, count]) => ({
//   utilityType,
//   count,
//   percent: ((count / total) * 100).toFixed(1) + '%'
// }));

// const UtilityChart = () => {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h2 className="text-lg font-semibold mb-4">Utility Distribution</h2>
//       <ResponsiveContainer width="100%" height={500}>
//         <BarChart data={chartData}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis
//             dataKey="utilityType"
//             interval={0}
//             angle={-45}
//             textAnchor="end"
//             height={150}
//           />
//           <YAxis />
//           <Tooltip />
//           <Bar dataKey="count" fill="#10B981">
//             <LabelList dataKey="percent" position="top" />
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };

// export default UtilityChart;
// 2nd code

// src/components/UtilityChart.js
// import React from 'react';
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   LabelList
// } from 'recharts';
// import rawData from '../data/utilityData.json';

// // Step 1: Aggregate counts per unique utility
// const utilityCounts = {};
// Object.entries(rawData).forEach(([key, count]) => {
//   // Split on either "||" or single "|"
//   const utilities = key.split(/\|\|?/)
//     .map(u => u.trim())
//     .filter(Boolean); // remove empty strings

//   utilities.forEach(utility => {
//     utilityCounts[utility] = (utilityCounts[utility] || 0) + count;
//   });
// });

// // Step 2: Calculate total and percentages
// const total = Object.values(utilityCounts).reduce((sum, val) => sum + val, 0);

// const chartData = Object.entries(utilityCounts).map(([utilityType, count]) => ({
//   utilityType,
//   count,
//   percent: ((count / total) * 100).toFixed(1) + '%'
// }));

// const UtilityChart = () => {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h2 className="text-lg font-semibold mb-4">Utility Distribution</h2>
//       <ResponsiveContainer width="100%" height={500}>
//   <BarChart data={chartData} layout="vertical">
//     <CartesianGrid strokeDasharray="3 3" />
//     <XAxis type="number" />
//     <YAxis
//       dataKey="utilityType"
//       type="category"
//       width={200} // space for long names
//     />
//     <Tooltip />
//     <Bar dataKey="count" fill="#10B981">
//       <LabelList dataKey="percent" position="right" />
//     </Bar>
//   </BarChart>
// </ResponsiveContainer>

//     </div>
//   );
// };

// export default UtilityChart;
// // export default UtilityChart;

// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   LabelList,
//   Label,
// } from "recharts";

// const UtilityChart = () => {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h2 className="text-lg font-semibold mb-4">Utility Distribution</h2>
//       <ResponsiveContainer width="100%" height={500}>
//         <BarChart data={chartData} layout="vertical">
//           <CartesianGrid strokeDasharray="3 3" />

//           {/* X-Axis (Numbers) */}
//           <XAxis type="number">
//             <Label
//               value="Count of Utilities"
//               position="insideBottom"
//               offset={-5}
//             />
//           </XAxis>

//           {/* Y-Axis (Categories) */}
//           <YAxis dataKey="utilityType" type="category" width={200}>
//             <Label
//               value="Utility Type"
//               angle={-90}
//               position="insideLeft"
//               style={{ textAnchor: "middle" }}
//             />
//           </YAxis>

//           <Tooltip />

//           <Bar dataKey="count" fill="#10B981">
//             <LabelList dataKey="percent" position="right" />
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// };
// export default UtilityChart;




import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  Label,
} from "recharts";
import rawData from "../data/utilityData.json"; // adjust path if needed

// 1️⃣ Transform raw object into aggregated counts
const utilityCounts = {};
Object.entries(rawData).forEach(([key, count]) => {
  // Split on both "||" and single "|"
  const utilities = key.split(/\|\|?/)
    .map(u => u.trim())
    .filter(Boolean);

  utilities.forEach(utility => {
    utilityCounts[utility] = (utilityCounts[utility] || 0) + count;
  });
});

// 2️⃣ Calculate total and build chartData array
const total = Object.values(utilityCounts).reduce((sum, val) => sum + val, 0);

const chartData = Object.entries(utilityCounts)
  .map(([utilityType, count]) => ({
    utilityType,
    count,
    percent: ((count / total) * 100).toFixed(1) + "%"
  }))
  .sort((a, b) => b.count - a.count) // biggest first
  .slice(0, 10);

// 3️⃣ Component
const UtilityChart = () => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Utility Distribution</h2>
      <ResponsiveContainer width="100%" height={500}>
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />

          {/* X-Axis (Numbers) */}
          <XAxis type="number">
            <Label
              value="Count of Utilities"
              position="insideBottom"
              offset={-5}
            />
          </XAxis>

          {/* Y-Axis (Categories) */}
          <YAxis dataKey="utilityType" type="category" width={200}>
            <Label
              value="Utility Type"
              angle={-90}
              position="insideLeft"
              style={{ textAnchor: "middle" }}
            />
          </YAxis>

          <Tooltip />

          <Bar dataKey="count" fill="#10B981">
            <LabelList dataKey="percent" position="right" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UtilityChart;
