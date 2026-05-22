export interface User {
  email: string;
  company?: string;
}

export interface StatItem {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
}

export interface PricingPlan {
  title: string;
  subtitle: string;
  price: string;
  description: string;
  features: readonly string[];
  isPopular: boolean;
}

export interface Material {
  id: string;
  name: string;
  level: number;
  unit: string;
  qtyText: string;
}

export interface AlertItem {
  id: string;
  severity: 'critical' | 'warning' | 'success';
  title: string;
  description: string;
}

export interface LedgerLog {
  id: string;
  materialName: string;
  siteId: string;
  dispatchQty: string;
  supplierNode: string;
  status: 'Delivered' | 'Delayed' | 'Transit';
}

