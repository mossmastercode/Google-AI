/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { DailySale } from '../types';
import CustomTooltip from './CustomTooltip';

interface DailySalesChartProps {
  data: DailySale[];
  totalSales: number;
  startDate: string;
  endDate: string;
}

export default function DailySalesChart({ data, totalSales, startDate, endDate }: DailySalesChartProps) {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg shadow-slate-950/50">
      <h2 className="text-2xl font-bold text-gray-200 mb-4">Daily Sales Trend</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.6)" />
          <YAxis stroke="rgba(255, 255, 255, 0.6)" />
          <Tooltip content={<CustomTooltip totalSales={totalSales} startDate={startDate} endDate={endDate} />} />
          <Legend />
          <Line type="monotone" dataKey="sales" stroke="#8884d8" activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
