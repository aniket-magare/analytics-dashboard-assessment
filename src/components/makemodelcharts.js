// src/components/makemodelcharts.js
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts";
import makeModelData from "../data/makeModelData.json";

export default function MakeModelCharts() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart
        data={makeModelData}
        margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          dataKey="model"
          angle={-45}
          textAnchor="end"
          interval={0}
          height={80}
        />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#82ca9d" name="Registrations" />
      </BarChart>
    </ResponsiveContainer>
  );
}
