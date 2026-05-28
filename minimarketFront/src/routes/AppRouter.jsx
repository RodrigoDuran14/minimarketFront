import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import PointOfSale from '../pages/PointOfSale'
import SectionTickets from '../pages/SectionTickets'
import Products from '../pages/Products'
import Customers from '../pages/Customers'
import Employees from '../pages/Employees'
import Salaries from '../pages/Salaries'
import Suppliers from '../pages/Suppliers'
import Purchases from '../pages/Purchases'
import Promotions from '../pages/Promotions'
import CashDrawer from '../pages/CashDrawer'
import BankAccounts from '../pages/BankAccounts'
import Reports from '../pages/Reports'
import Settings from '../pages/Settings'
import ProtectedRoute from './ProtectedRoute'
import AdminLayout from '../layouts/AdminLayout'
import CashierLayout from '../layouts/CashierLayout'
import SectionLayout from '../layouts/SectionLayout'
import ManagerLayout from '../layouts/ManagerLayout'

const roleLayouts = {
  admin_general: AdminLayout,
  branch_manager: ManagerLayout,
  cashier: CashierLayout,
  section_employee: SectionLayout,
}

export const AppRouter = () => {
  const { user } = useSelector((state) => state.auth)
  const Layout = user ? roleLayouts[user.role] : null

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    )
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/pos" element={<ProtectedRoute allowedRoles={['cashier', 'branch_manager', 'admin_general']}><PointOfSale /></ProtectedRoute>} />
        <Route path="/section-tickets" element={<ProtectedRoute allowedRoles={['section_employee']}><SectionTickets /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute allowedRoles={['admin_general', 'branch_manager']}><Products /></ProtectedRoute>} />
        <Route path="/customers" element={<ProtectedRoute allowedRoles={['admin_general', 'branch_manager', 'cashier']}><Customers /></ProtectedRoute>} />
        <Route path="/employees" element={<ProtectedRoute allowedRoles={['admin_general', 'branch_manager']}><Employees /></ProtectedRoute>} />
        <Route path="/salaries" element={<ProtectedRoute allowedRoles={['admin_general']}><Salaries /></ProtectedRoute>} />
        <Route path="/suppliers" element={<ProtectedRoute allowedRoles={['admin_general']}><Suppliers /></ProtectedRoute>} />
        <Route path="/purchases" element={<ProtectedRoute allowedRoles={['admin_general', 'branch_manager']}><Purchases /></ProtectedRoute>} />
        <Route path="/promotions" element={<ProtectedRoute allowedRoles={['admin_general', 'branch_manager']}><Promotions /></ProtectedRoute>} />
        <Route path="/cash-drawer" element={<ProtectedRoute allowedRoles={['cashier', 'branch_manager', 'admin_general']}><CashDrawer /></ProtectedRoute>} />
        <Route path="/bank-accounts" element={<ProtectedRoute allowedRoles={['admin_general']}><BankAccounts /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute allowedRoles={['admin_general', 'branch_manager']}><Reports /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute allowedRoles={['admin_general']}><Settings /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Layout>
  )
}