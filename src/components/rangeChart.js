// src/components/RangeChart.js
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList
} from 'recharts';
import rangeData from '../data/rangeData.json';

// Calculate total count for percentage labels
const total = rangeData.reduce((sum, item) => sum + item.count, 0);

// Add percentage to each data point
const dataWithPercent = rangeData.map(item => ({
  ...item,
  percent: ((item.count / total) * 100).toFixed(1) + '%'
}));

const RangeChart = () => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Electric Range Distribution</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={dataWithPercent}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="rangeBracket" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#3B82F6">
            <LabelList dataKey="percent" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RangeChart;
