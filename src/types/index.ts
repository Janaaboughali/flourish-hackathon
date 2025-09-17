// Common types for the application

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Chart data types for Recharts
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

// Table column type for TanStack Table
export interface TableColumn<T> {
  id: string;
  header: string;
  accessorKey: keyof T;
  cell?: (value: any) => React.ReactNode;
}

// CSV data type for PapaParse
export interface CSVRow {
  [key: string]: string | number;
}
