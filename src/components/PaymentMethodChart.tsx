/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { PaymentMethodSale } from '../types';
import CustomTooltip from './CustomTooltip';

interface PaymentMethodChartProps {
  data: PaymentMethodSale[];
  totalSales: number;
  startDate: string;
  endDate: string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function PaymentMethodChart({ data, totalSales, startDate, endDate }: PaymentMethodChartProps) {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg shadow-slate-950/50">
      <h2 className="text-2xl font-bold text-gray-200 mb-4">Sales by Payment Method</h2>
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={150}
            fill="#8884d8"
            dataKey="sales"
            nameKey="name"
            label={(entry) => `${entry.name}: $${entry.sales.toFixed(2)}`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip totalSales={totalSales} startDate={startDate} endDate={endDate} />} />
          <Legend wrapperStyle={{ color: '#fff' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
