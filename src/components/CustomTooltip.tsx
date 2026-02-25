/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { TooltipProps } from 'recharts';
import type { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';

interface CustomTooltipProps extends TooltipProps<ValueType, NameType> {
  totalSales: number;
  startDate?: string;
  endDate?: string;
}

export default function CustomTooltip({ active, payload, label, totalSales, startDate, endDate }: CustomTooltipProps) {
  if (active && payload && payload.length && totalSales > 0) {
    const data = payload[0];
    const value = data.value as number;
    const name = data.name || label;
    const percentage = (value / totalSales) * 100;

    return (
      <div className="p-2 bg-slate-800 border border-slate-700 rounded-md shadow-lg">
        <p className="label font-bold text-gray-50">{`${name}`}</p>
        <p className="intro text-gray-300">{`Sales: $${value.toFixed(2)}`}</p>
        <p className="desc text-gray-400">{`Contribution: ${percentage.toFixed(2)}%`}</p>
        {startDate && endDate && <p className="text-xs text-gray-500 pt-2">Date Range: {startDate} to {endDate}</p>}
      </div>
    );
  }

  return null;
}
