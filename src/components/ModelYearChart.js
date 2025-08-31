// import React from 'react';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Label } from 'recharts';
// import modelYearData from '../data/modelYearData.json'; // ✅ Make sure this file exists

// export default function ModelYearChart() {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h3 className="text-lg font-semibold text-gray-700 mb-2">EVs by Model Year</h3>
//       <ResponsiveContainer width="100%" height={300}>
//         <BarChart data={modelYearData}>
//           <CartesianGrid strokeDasharray="3 3" />
//           <XAxis dataKey="year">
//             <Label value="Model Year" offset={-5} position="insideBottom" />
//           </XAxis>
//           <YAxis>
//             <Label value="EV Count" angle={-90} position="insideLeft" />
//           </YAxis>
//           <Tooltip />
//           <Bar dataKey="count" fill="#6366f1" />
//         </BarChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';
import modelYearData from '../data/modelYearData.json';

export default function ModelYearChart() {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-4">Model Year Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={modelYearData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#4F46E5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
