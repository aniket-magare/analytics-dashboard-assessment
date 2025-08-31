import React from 'react';
import dashboardData from '../data/dashboardData.json'; // ✅ Make sure this file exists

export default function EVSummaryCards() {
  const { totalVehicles, uniqueStates, topMakes } = dashboardData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Total EVs */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold text-gray-700">Total EVs</h3>
        <p className="text-2xl font-bold text-indigo-600">{totalVehicles}</p>
      </div>

      {/* States Covered */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold text-gray-700">States Covered</h3>
        <p className="text-2xl font-bold text-green-600">{uniqueStates}</p>
      </div>

      {/* Top 5 Makes */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold text-gray-700">Top 5 Makes</h3>
        <ul className="mt-2 space-y-1">
          {topMakes.map(({ make, count }) => (
            <li key={make} className="flex justify-between text-gray-600">
              <span>{make}</span>
              <span>{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
