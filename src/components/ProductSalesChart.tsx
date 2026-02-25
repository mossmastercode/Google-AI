/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { ProductSale } from '../types';
import CustomTooltip from './CustomTooltip';

interface ProductSalesChartProps {
  data: ProductSale[];
  totalSales: number;
  startDate: string;
  endDate: string;
}

export default function ProductSalesChart({ data, totalSales, startDate, endDate }: ProductSalesChartProps) {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg shadow-slate-950/50">
      <h2 className="text-2xl font-bold text-gray-200 mb-4">Sales by Product</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.6)" />
          <YAxis stroke="rgba(255, 255, 255, 0.6)" />
          <Tooltip content={<CustomTooltip totalSales={totalSales} startDate={startDate} endDate={endDate} />} />
          <Legend />
          <Bar dataKey="sales" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
