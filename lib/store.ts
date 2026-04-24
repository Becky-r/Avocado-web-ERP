import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  User,
  Product,
  InventoryBatch,
  Customer,
  SalesOrder,
  Supplier,
  PurchaseOrder,
  Employee,
  Attendance,
  PayrollRecord,
  GLAccount,
  JournalEntry,
  Invoice,
  DeliveryRoute,
  Shipment,
  DashboardMetrics,
} from './types';

interface ERPStore {
  // Auth
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  logout: () => void;

  // UI State
  sidebarMinimized: boolean;
  setSidebarMinimized: (minimized: boolean) => void;

  // Inventory
  products: Product[];
  batches: InventoryBatch[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addBatch: (batch: InventoryBatch) => void;
  updateBatch: (batch: InventoryBatch) => void;
  getTotalInventoryValue: () => number;

  // Sales
  customers: Customer[];
  orders: SalesOrder[];
  addCustomer: (customer: Customer) => void;
  updateCustomer: (customer: Customer) => void;
  deleteCustomer: (id: string) => void;
  addOrder: (order: SalesOrder) => void;
  updateOrder: (order: SalesOrder) => void;
  deleteOrder: (id: string) => void;

  // Procurement
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  addSupplier: (supplier: Supplier) => void;
  updateSupplier: (supplier: Supplier) => void;
  deleteSupplier: (id: string) => void;
  addPurchaseOrder: (po: PurchaseOrder) => void;
  updatePurchaseOrder: (po: PurchaseOrder) => void;

  // HR
  employees: Employee[];
  attendance: Attendance[];
  payroll: PayrollRecord[];
  addEmployee: (employee: Employee) => void;
  updateEmployee: (employee: Employee) => void;
  deleteEmployee: (id: string) => void;
  addAttendance: (record: Attendance) => void;
  addPayroll: (record: PayrollRecord) => void;

  // Finance
  accounts: GLAccount[];
  journalEntries: JournalEntry[];
  invoices: Invoice[];
  addAccount: (account: GLAccount) => void;
  updateAccount: (account: GLAccount) => void;
  deleteAccount: (id: string) => void;
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;
  addJournalEntry: (entry: JournalEntry) => void;

  // Distribution
  routes: DeliveryRoute[];
  shipments: Shipment[];
  addRoute: (route: DeliveryRoute) => void;
  addShipment: (shipment: Shipment) => void;

  // Dashboard
  getMetrics: () => DashboardMetrics;
}

// Mock data
const mockUser: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@avocadoerp.com',
  role: 'admin',
  department: 'Management',
  createdAt: new Date(),
};

const mockProducts: Product[] = [
  {
    id: '1',
    sku: 'AVO-001',
    name: 'Hass Avocados - Premium',
    description: 'Premium quality Hass avocados from local farms',
    category: 'Fresh Produce',
    grade: 'premium',
    price: 45,
    costPrice: 25,
    unit: 'box (30 units)',
    status: 'active',
    supplier: 'Local Farm Co',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    sku: 'AVO-002',
    name: 'Fuerte Avocados - Standard',
    description: 'Standard quality Fuerte avocados',
    category: 'Fresh Produce',
    grade: 'standard',
    price: 35,
    costPrice: 20,
    unit: 'box (30 units)',
    status: 'active',
    supplier: 'Green Valley Farms',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '3',
    sku: 'AVO-003',
    name: 'Pinkerton Avocados - Commercial',
    description: 'Commercial grade Pinkerton avocados for bulk buyers',
    category: 'Fresh Produce',
    grade: 'commercial',
    price: 25,
    costPrice: 15,
    unit: 'box (30 units)',
    status: 'active',
    supplier: 'Bulk Suppliers Inc',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
];

const mockBatches: InventoryBatch[] = [
  {
    id: 'batch-1',
    productId: '1',
    batchNumber: 'HAS-2024-001',
    quantity: 500,
    qualityScore: 95,
    harvestDate: new Date('2024-04-01'),
    expiryDate: new Date('2024-04-20'),
    location: 'Cold Storage A',
    status: 'good',
    temperature: 8,
    humidity: 85,
    createdAt: new Date('2024-04-01'),
  },
  {
    id: 'batch-2',
    productId: '2',
    batchNumber: 'FUE-2024-001',
    quantity: 350,
    qualityScore: 88,
    harvestDate: new Date('2024-04-02'),
    expiryDate: new Date('2024-04-19'),
    location: 'Cold Storage B',
    status: 'good',
    temperature: 8,
    humidity: 82,
    createdAt: new Date('2024-04-02'),
  },
];

const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Fresh Market Chains',
    email: 'contact@freshmarket.com',
    phone: '+1-555-0101',
    address: '123 Market St',
    city: 'Los Angeles',
    country: 'USA',
    type: 'retail',
    creditLimit: 50000,
    outstandingBalance: 15000,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'cust-2',
    name: 'Green Wholesale Distribution',
    email: 'sales@greendist.com',
    phone: '+1-555-0102',
    address: '456 Warehouse Ave',
    city: 'Long Beach',
    country: 'USA',
    type: 'distributor',
    creditLimit: 100000,
    outstandingBalance: 45000,
    createdAt: new Date('2024-01-20'),
  },
];

const mockSuppliers: Supplier[] = [
  {
    id: 'supp-1',
    name: 'Local Farm Co',
    email: 'supplier@localfarm.com',
    phone: '+1-555-0201',
    address: '789 Farm Rd',
    city: 'San Diego',
    country: 'USA',
    rating: 4.8,
    leadTime: 3,
    paymentTerms: 'Net 30',
    creditLimit: 50000,
    outstandingBalance: 12500,
    status: 'active',
    createdAt: new Date('2024-01-01'),
  },
];

const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: 'po-1',
    poNumber: 'PO-1001',
    supplierId: 'supp-1',
    items: [
      { productId: 'prod-1', quantity: 50, unitPrice: 120, total: 6000 },
      { productId: 'prod-2', quantity: 30, unitPrice: 80, total: 2400 },
    ],
    subtotal: 8400,
    tax: 840,
    total: 9240,
    status: 'partial',
    expectedDelivery: new Date('2024-05-15'),
    notes: 'Seasonal avocado shipment',
    createdAt: new Date('2024-04-05'),
    updatedAt: new Date('2024-04-05'),
  },
];

const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-1001',
    customerId: 'cust-1',
    orderId: undefined,
    amount: 8500,
    tax: 850,
    total: 9350,
    dueDate: new Date('2024-05-15'),
    status: 'sent',
    createdAt: new Date('2024-04-05'),
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-1002',
    customerId: 'cust-2',
    orderId: undefined,
    amount: 6500,
    tax: 650,
    total: 7150,
    dueDate: new Date('2024-05-10'),
    status: 'sent',
    createdAt: new Date('2024-04-10'),
  },
];

const mockEmployees: Employee[] = [
  {
    id: 'emp-1',
    employeeId: 'EMP001',
    firstName: 'John',
    lastName: 'Manager',
    email: 'john.manager@avocado.com',
    phone: '+1-555-0301',
    department: 'Operations',
    position: 'Manager',
    baseSalary: 60000,
    hireDate: new Date('2023-01-15'),
    status: 'active',
    createdAt: new Date('2023-01-15'),
  },
  {
    id: 'emp-2',
    employeeId: 'EMP002',
    firstName: 'Sarah',
    lastName: 'Operator',
    email: 'sarah.operator@avocado.com',
    phone: '+1-555-0302',
    department: 'Operations',
    position: 'Warehouse Operator',
    baseSalary: 35000,
    hireDate: new Date('2023-06-01'),
    status: 'active',
    manager: 'emp-1',
    createdAt: new Date('2023-06-01'),
  },
];

const mockAccounts: GLAccount[] = [
  {
    id: 'acc-1',
    code: '1000',
    name: 'Cash',
    type: 'asset',
    balance: 500000,
    status: 'active',
    createdAt: new Date(),
  },
  {
    id: 'acc-2',
    code: '4000',
    name: 'Sales Revenue',
    type: 'revenue',
    balance: 250000,
    status: 'active',
    createdAt: new Date(),
  },
  {
    id: 'acc-3',
    code: '5000',
    name: 'Cost of Goods Sold',
    type: 'expense',
    balance: 120000,
    status: 'active',
    createdAt: new Date(),
  },
];

export const useERPStore = create<ERPStore>()(
  persist(
    (set, get) => ({
      // Auth
      currentUser: mockUser,
      setCurrentUser: (user) => set({ currentUser: user }),
      logout: () => set({ currentUser: null }),

      // Inventory
      products: mockProducts,
      batches: mockBatches,
      addProduct: (product) =>
        set((state) => ({ products: [...state.products, product] })),
      updateProduct: (product) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === product.id ? product : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      addBatch: (batch) =>
        set((state) => ({ batches: [...state.batches, batch] })),
      updateBatch: (batch) =>
        set((state) => ({
          batches: state.batches.map((b) => (b.id === batch.id ? batch : b)),
        })),
      getTotalInventoryValue: () => {
        const { batches, products } = get();
        return batches.reduce((total, batch) => {
          const product = products.find((p) => p.id === batch.productId);
          return total + (product?.price || 0) * batch.quantity;
        }, 0);
      },

      // Sales
      customers: mockCustomers,
      orders: [],
      addCustomer: (customer) =>
        set((state) => ({ customers: [...state.customers, customer] })),
      updateCustomer: (customer) =>
        set((state) => ({
          customers: state.customers.map((c) => (c.id === customer.id ? customer : c)),
        })),
      deleteCustomer: (id) =>
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
        })),
      addOrder: (order) =>
        set((state) => ({ orders: [...state.orders, order] })),
      updateOrder: (order) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === order.id ? order : o)),
        })),
      deleteOrder: (id) =>
        set((state) => ({
          orders: state.orders.filter((o) => o.id !== id),
        })),

      // Procurement
      suppliers: mockSuppliers,
      purchaseOrders: mockPurchaseOrders,
      addSupplier: (supplier) =>
        set((state) => ({ suppliers: [...state.suppliers, supplier] })),
      updateSupplier: (supplier) =>
        set((state) => ({
          suppliers: state.suppliers.map((s) => (s.id === supplier.id ? supplier : s)),
        })),
      deleteSupplier: (id) =>
        set((state) => ({
          suppliers: state.suppliers.filter((s) => s.id !== id),
        })),
      addPurchaseOrder: (po) =>
        set((state) => ({ purchaseOrders: [...state.purchaseOrders, po] })),
      updatePurchaseOrder: (po) =>
        set((state) => ({
          purchaseOrders: state.purchaseOrders.map((p) =>
            p.id === po.id ? po : p
          ),
        })),

      // HR
      employees: mockEmployees,
      attendance: [],
      payroll: [],
      addEmployee: (employee) =>
        set((state) => ({ employees: [...state.employees, employee] })),
      updateEmployee: (employee) =>
        set((state) => ({
          employees: state.employees.map((e) => (e.id === employee.id ? employee : e)),
        })),
      deleteEmployee: (id) =>
        set((state) => ({
          employees: state.employees.filter((e) => e.id !== id),
        })),
      addAttendance: (record) =>
        set((state) => ({ attendance: [...state.attendance, record] })),
      addPayroll: (record) =>
        set((state) => ({ payroll: [...state.payroll, record] })),

      // Finance
      accounts: mockAccounts,
      journalEntries: [],
      invoices: mockInvoices,
      addAccount: (account) =>
        set((state) => ({ accounts: [...state.accounts, account] })),
      updateAccount: (account) =>
        set((state) => ({
          accounts: state.accounts.map((a) => (a.id === account.id ? account : a)),
        })),
      deleteAccount: (id) =>
        set((state) => ({
          accounts: state.accounts.filter((a) => a.id !== id),
        })),
      addInvoice: (invoice) =>
        set((state) => ({ invoices: [...state.invoices, invoice] })),
      updateInvoice: (invoice) =>
        set((state) => ({
          invoices: state.invoices.map((i) => (i.id === invoice.id ? invoice : i)),
        })),
      deleteInvoice: (id) =>
        set((state) => ({
          invoices: state.invoices.filter((i) => i.id !== id),
        })),
      addJournalEntry: (entry) =>
        set((state) => ({
          journalEntries: [...state.journalEntries, entry],
        })),

      // Distribution
      routes: [],
      shipments: [],
      addRoute: (route) =>
        set((state) => ({ routes: [...state.routes, route] })),
      addShipment: (shipment) =>
        set((state) => ({ shipments: [...state.shipments, shipment] })),

      // Dashboard
      getMetrics: () => {
        const state = get();
        return {
          totalRevenue: 250000,
          totalOrders: state.orders.length + 15,
          activeProducts: state.products.filter((p) => p.status === 'active').length,
          totalInventoryValue: state.getTotalInventoryValue(),
          pendingOrders: state.orders.filter((o) => o.status === 'pending').length + 3,
          lowStockItems: state.batches.filter((b) => b.quantity < 100).length,
          outstandingPayables: 75000,
          totalEmployees: state.employees.length,
        };
      },
    }),
    {
      name: 'avocado-erp-store',
    }
  )
);
