/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { csvParse } from 'd3-dsv';
import { salesDataCSV } from '../salesData';
import type { SalesData, ProductSale, DailySale } from '../types';
import ProductSalesChart from './ProductSalesChart';
import PaymentMethodChart from './PaymentMethodChart';
import DateRangeFilter from './DateRangeFilter';
import DailySalesChart from './DailySalesChart';

export default function Dashboard() {
  const [startDate, setStartDate] = useState('2025-08-15');
  const [endDate, setEndDate] = useState('2025-10-07');

  const data: SalesData[] = useMemo(() => {
    const parsedData = csvParse(salesDataCSV, (d) => {
      return {
        'Order Number': d['Order Number']!,
        Product: d['Product']!,
        Price: parseFloat(d['Price']!.replace('$', '')),
        Date: new Date(d['Date']!),
        'Payment Method': d['Payment Method']!,
      };
    });
    return parsedData as SalesData[];
  }, []);

  const filteredData = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return data.filter(sale => sale.Date >= start && sale.Date <= end);
  }, [data, startDate, endDate]);

  const { productSales, paymentMethodSales, dailySales, totalSales } = useMemo(() => {
    const salesByProduct = filteredData.reduce((acc, sale) => {
      if (!acc[sale.Product]) {
        acc[sale.Product] = 0;
      }
      acc[sale.Product] += sale.Price;
      return acc;
    }, {} as { [key: string]: number });

    const salesByPaymentMethod = filteredData.reduce((acc, sale) => {
      if (!acc[sale['Payment Method']]) {
        acc[sale['Payment Method']] = 0;
      }
      acc[sale['Payment Method']] += sale.Price;
      return acc;
    }, {} as { [key: string]: number });

    const salesByDay = filteredData.reduce((acc, sale) => {
      const date = sale.Date.toISOString().split('T')[0];
      if (!acc[date]) {
        acc[date] = 0;
      }
      acc[date] += sale.Price;
      return acc;
    }, {} as { [key: string]: number });

    return {
      productSales: Object.entries(salesByProduct).map(([name, sales]) => ({
        name,
        sales,
      })),
      paymentMethodSales: Object.entries(salesByPaymentMethod).map(([name, sales]) => ({
        name,
        sales,
      })),
      dailySales: Object.entries(salesByDay).map(([date, sales]) => ({
        date,
        sales,
      })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
      totalSales: filteredData.reduce((sum, sale) => sum + sale.Price, 0),
    };
  }, [filteredData]);



  return (
    <div className="bg-slate-900 text-white min-h-screen p-8 font-sans">
            <div className="mb-8">
        <DateRangeFilter 
          startDate={startDate} 
          endDate={endDate} 
          onStartDateChange={setStartDate} 
          onEndDateChange={setEndDate} 
        />
      </div>
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-50 tracking-tight">Sales Dashboard</h1>
        <p className="text-gray-400">Visualizing sales data for analysis.</p>
      </header>
      <main>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <ProductSalesChart data={productSales} totalSales={totalSales} startDate={startDate} endDate={endDate} />
          <PaymentMethodChart data={paymentMethodSales} totalSales={totalSales} startDate={startDate} endDate={endDate} />
        </div>
        <div>
          <DailySalesChart data={dailySales} totalSales={totalSales} startDate={startDate} endDate={endDate} />
        </div>
      </main>
    </div>
  );
}
