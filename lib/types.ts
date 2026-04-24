// Auth
export type UserRole = 'admin' | 'manager' | 'operator' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  avatar?: string;
  createdAt: Date;
}

// Inventory
export type ProductStatus = 'active' | 'inactive' | 'discontinued';
export type ProductGrade = 'premium' | 'standard' | 'commercial';

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  grade: ProductGrade;
  price: number;
  costPrice: number;
  unit: string;
  status: ProductStatus;
  supplier?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InventoryBatch {
  id: string;
  productId: string;
  batchNumber: string;
  quantity: number;
  qualityScore: number;
  harvestDate: Date;
  expiryDate: Date;
  location: string;
  status: 'good' | 'aging' | 'alert' | 'expired';
  temperature: number;
  humidity: number;
  createdAt: Date;
}

export interface InventoryTransaction {
  id: string;
  batchId: string;
  type: 'inbound' | 'outbound' | 'adjustment' | 'return';
  quantity: number;
  reference: string;
  notes: string;
  createdBy: string;
  createdAt: Date;
}

// Sales
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'refunded';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  type: 'retail' | 'wholesale' | 'distributor';
  creditLimit: number;
  outstandingBalance: number;
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  notes: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  deliveryDate?: Date;
}

// Procurement
export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  leadTime: number; // days
  paymentTerms: string;
  creditLimit: number;
  outstandingBalance: number;
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface PurchaseRequisition {
  id: string;
  requNumber: string;
  items: {
    productId: string;
    quantity: number;
    estimatedCost: number;
  }[];
  status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'ordered';
  requestedBy: string;
  approvedBy?: string;
  createdAt: Date;
  approvalDate?: Date;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  items: {
    productId: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'draft' | 'sent' | 'confirmed' | 'partial' | 'delivered' | 'cancelled';
  expectedDelivery: Date;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

// HR & Payroll
export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  baseSalary: number;
  hireDate: Date;
  status: 'active' | 'inactive' | 'on-leave';
  manager?: string;
  createdAt: Date;
}

export interface Attendance {
  id: string;
  employeeId: string;
  date: Date;
  checkIn: string;
  checkOut?: string;
  status: 'present' | 'absent' | 'late' | 'half-day';
  notes?: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  period: string;
  baseSalary: number;
  bonus: number;
  deductions: number;
  netSalary: number;
  status: 'draft' | 'approved' | 'paid';
  paidDate?: Date;
  createdAt: Date;
}

// Finance & Accounting
export type TransactionType = 'revenue' | 'expense' | 'transfer' | 'tax';
export type AccountingStatus = 'draft' | 'posted' | 'reconciled';

export interface GLAccount {
  id: string;
  code: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  balance: number;
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface JournalEntry {
  id: string;
  entryNumber: string;
  date: Date;
  description: string;
  status: AccountingStatus;
  lines: {
    accountId: string;
    debit: number;
    credit: number;
    description: string;
  }[];
  createdBy: string;
  createdAt: Date;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  orderId?: string;
  amount: number;
  tax: number;
  total: number;
  dueDate: Date;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  paidDate?: Date;
  createdAt: Date;
}

// Distribution & Logistics
export interface DeliveryRoute {
  id: string;
  routeName: string;
  driver: string;
  vehicle: string;
  date: Date;
  stops: {
    orderId: string;
    customerId: string;
    sequence: number;
    status: 'pending' | 'delivered';
    deliveryTime?: string;
  }[];
  status: 'planned' | 'in-transit' | 'completed';
  kilometers: number;
  createdAt: Date;
}

export interface Shipment {
  id: string;
  shipmentNumber: string;
  orderId: string;
  trackingNumber: string;
  carrier: string;
  status: 'packed' | 'in-transit' | 'out-for-delivery' | 'delivered' | 'failed';
  estimatedDelivery: Date;
  actualDelivery?: Date;
  weight: number;
  cost: number;
  createdAt: Date;
  updatedAt: Date;
}

// Dashboard
export interface DashboardMetrics {
  totalRevenue: number;
  totalOrders: number;
  activeProducts: number;
  totalInventoryValue: number;
  pendingOrders: number;
  lowStockItems: number;
  outstandingPayables: number;
  totalEmployees: number;
}
