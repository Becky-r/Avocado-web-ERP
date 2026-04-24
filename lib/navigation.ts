import type { UserRole } from './types';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Users,
  DollarSign,
  Warehouse,
  Settings,
  LogOut,
  BarChart3,
  Shield,
  Clock,
} from 'lucide-react';

export interface NavigationItem {
  label: string;
  href: string;
  icon: React.ElementType;
  submenu?: NavigationItem[];
  requiredRoles?: UserRole[];
}

/**
 * Role-based navigation items
 * Only items with matching roles or no role restriction will be shown
 */
export const roleBasedNavigation: Record<UserRole, NavigationItem[]> = {
  admin: [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      requiredRoles: ['admin', 'manager', 'operator', 'viewer'],
    },
    {
      label: 'Inventory',
      href: '/inventory',
      icon: Package,
      requiredRoles: ['admin', 'manager', 'operator'],
      submenu: [
        { label: 'Products', href: '/inventory/products', icon: Package, requiredRoles: ['admin', 'manager', 'operator'] },
        { label: 'Batches', href: '/inventory/batches', icon: Warehouse, requiredRoles: ['admin', 'manager', 'operator'] },
        { label: 'Locations', href: '/inventory/locations', icon: Warehouse, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Sales',
      href: '/sales',
      icon: ShoppingCart,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Orders', href: '/sales/orders', icon: ShoppingCart, requiredRoles: ['admin', 'manager'] },
        { label: 'Customers', href: '/sales/customers', icon: Users, requiredRoles: ['admin', 'manager'] },
        { label: 'Customer Credit', href: '/sales/customers/credit', icon: DollarSign, requiredRoles: ['admin', 'manager'] },
        { label: 'Credit Sales', href: '/sales/credit-sale', icon: ShoppingCart, requiredRoles: ['admin', 'manager'] },
        { label: 'Invoices', href: '/sales/invoices', icon: BarChart3, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Procurement',
      href: '/procurement',
      icon: Truck,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Suppliers', href: '/procurement/suppliers', icon: Truck, requiredRoles: ['admin', 'manager'] },
        { label: 'Supplier Credit', href: '/procurement/suppliers/credit', icon: DollarSign, requiredRoles: ['admin', 'manager'] },
        { label: 'POs', href: '/procurement/purchase-orders', icon: Truck, requiredRoles: ['admin', 'manager'] },
        { label: 'Requisitions', href: '/procurement/requisitions', icon: Truck, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'HR & Payroll',
      href: '/hr',
      icon: Users,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Employees', href: '/hr/employees', icon: Users, requiredRoles: ['admin', 'manager'] },
        { label: 'Attendance', href: '/hr/attendance', icon: Clock, requiredRoles: ['admin', 'manager', 'operator'] },
        { label: 'Payroll', href: '/hr/payroll', icon: DollarSign, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Finance',
      href: '/finance',
      icon: DollarSign,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Accounts', href: '/finance/accounts', icon: DollarSign, requiredRoles: ['admin', 'manager'] },
        { label: 'Journal Entries', href: '/finance/journal', icon: BarChart3, requiredRoles: ['admin', 'manager'] },
        { label: 'Ledger', href: '/finance/ledger', icon: BarChart3, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Distribution',
      href: '/distribution',
      icon: Warehouse,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Routes', href: '/distribution/routes', icon: Truck, requiredRoles: ['admin', 'manager'] },
        { label: 'Shipments', href: '/distribution/shipments', icon: Truck, requiredRoles: ['admin', 'manager'] },
        { label: 'Tracking', href: '/distribution/tracking', icon: Truck, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'User Management',
      href: '/users',
      icon: Shield,
      requiredRoles: ['admin'],
    },
    {
      label: 'Reports',
      href: '/reports',
      icon: BarChart3,
      requiredRoles: ['admin', 'manager', 'viewer'],
    },
  ],
  manager: [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      requiredRoles: ['admin', 'manager', 'operator', 'viewer'],
    },
    {
      label: 'Inventory',
      href: '/inventory',
      icon: Package,
      requiredRoles: ['admin', 'manager', 'operator'],
      submenu: [
        { label: 'Products', href: '/inventory/products', icon: Package, requiredRoles: ['admin', 'manager', 'operator'] },
        { label: 'Batches', href: '/inventory/batches', icon: Warehouse, requiredRoles: ['admin', 'manager', 'operator'] },
      ],
    },
    {
      label: 'Sales',
      href: '/sales',
      icon: ShoppingCart,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Orders', href: '/sales/orders', icon: ShoppingCart, requiredRoles: ['admin', 'manager'] },
        { label: 'Customers', href: '/sales/customers', icon: Users, requiredRoles: ['admin', 'manager'] },
        { label: 'Invoices', href: '/sales/invoices', icon: BarChart3, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Procurement',
      href: '/procurement',
      icon: Truck,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Suppliers', href: '/procurement/suppliers', icon: Truck, requiredRoles: ['admin', 'manager'] },
        { label: 'POs', href: '/procurement/purchase-orders', icon: Truck, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'HR & Payroll',
      href: '/hr',
      icon: Users,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Employees', href: '/hr/employees', icon: Users, requiredRoles: ['admin', 'manager'] },
        { label: 'Attendance', href: '/hr/attendance', icon: Clock, requiredRoles: ['admin', 'manager', 'operator'] },
      ],
    },
    {
      label: 'Finance',
      href: '/finance',
      icon: DollarSign,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Accounts', href: '/finance/accounts', icon: DollarSign, requiredRoles: ['admin', 'manager'] },
        { label: 'Ledger', href: '/finance/ledger', icon: BarChart3, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Distribution',
      href: '/distribution',
      icon: Warehouse,
      requiredRoles: ['admin', 'manager'],
      submenu: [
        { label: 'Routes', href: '/distribution/routes', icon: Truck, requiredRoles: ['admin', 'manager'] },
        { label: 'Shipments', href: '/distribution/shipments', icon: Truck, requiredRoles: ['admin', 'manager'] },
      ],
    },
    {
      label: 'Reports',
      href: '/reports',
      icon: BarChart3,
      requiredRoles: ['admin', 'manager', 'viewer'],
    },
  ],
  operator: [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      requiredRoles: ['admin', 'manager', 'operator', 'viewer'],
    },
    {
      label: 'Inventory',
      href: '/inventory',
      icon: Package,
      requiredRoles: ['admin', 'manager', 'operator'],
      submenu: [
        { label: 'Products', href: '/inventory/products', icon: Package, requiredRoles: ['admin', 'manager', 'operator'] },
        { label: 'Batches', href: '/inventory/batches', icon: Warehouse, requiredRoles: ['admin', 'manager', 'operator'] },
      ],
    },
    {
      label: 'Sales',
      href: '/sales',
      icon: ShoppingCart,
      requiredRoles: ['admin', 'manager'],
    },
    {
      label: 'Attendance',
      href: '/hr/attendance',
      icon: Clock,
      requiredRoles: ['admin', 'manager', 'operator'],
    },
  ],
  viewer: [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      requiredRoles: ['admin', 'manager', 'operator', 'viewer'],
    },
    {
      label: 'Reports',
      href: '/reports',
      icon: BarChart3,
      requiredRoles: ['admin', 'manager', 'viewer'],
    },
  ],
};
