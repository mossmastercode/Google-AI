/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SalesData {
  'Order Number': string;
  Product: string;
  Price: number;
  Date: Date;
  'Payment Method': string;
}

export interface ProductSale {
  name: string;
  sales: number;
}

export interface PaymentMethodSale {
  name: string;
  sales: number;
}

export interface DailySale {
  date: string;
  sales: number;
}


