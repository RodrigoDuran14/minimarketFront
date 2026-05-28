import { NavLink } from 'react-router-dom'
import { 
  HomeIcon, 
  ShoppingCartIcon, 
  CubeIcon, 
  UsersIcon, 
  ClipboardDocumentListIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  TicketIcon,
  BanknotesIcon,
  BuildingStorefrontIcon,
  UserGroupIcon,
  TruckIcon,
  GiftIcon
} from '@heroicons/react/24/outline'

const navItems = {
  admin: [
    { path: '/dashboard', name: 'Dashboard', icon: HomeIcon },
    { path: '/products', name: 'Productos', icon: CubeIcon },
    { path: '/customers', name: 'Clientes', icon: UsersIcon },
    { path: '/employees', name: 'Empleados', icon: UserGroupIcon },
    { path: '/salaries', name: 'Sueldos', icon: BanknotesIcon },
    { path: '/suppliers', name: 'Proveedores', icon: TruckIcon },
    { path: '/purchases', name: 'Compras', icon: ClipboardDocumentListIcon },
    { path: '/promotions', name: 'Promociones', icon: GiftIcon },
    { path: '/reports', name: 'Reportes', icon: ChartBarIcon },
    { path: '/bank-accounts', name: 'Cuentas bancarias', icon: BuildingStorefrontIcon },
    { path: '/settings', name: 'Configuración', icon: Cog6ToothIcon },
  ],
  cashier: [
    { path: '/pos', name: 'Punto de venta', icon: ShoppingCartIcon },
    { path: '/cash-drawer', name: 'Caja', icon: BanknotesIcon },
    { path: '/customers', name: 'Clientes', icon: UsersIcon },
    { path: '/reports', name: 'Reportes', icon: ChartBarIcon },
  ],
  section: [
    { path: '/section-tickets', name: 'Tickets', icon: TicketIcon },
  ],
  manager: [
    { path: '/dashboard', name: 'Dashboard', icon: HomeIcon },
    { path: '/pos', name: 'Punto de venta', icon: ShoppingCartIcon },
    { path: '/products', name: 'Productos', icon: CubeIcon },
    { path: '/customers', name: 'Clientes', icon: UsersIcon },
    { path: '/employees', name: 'Empleados', icon: UserGroupIcon },
    { path: '/purchases', name: 'Compras', icon: ClipboardDocumentListIcon },
    { path: '/promotions', name: 'Promociones', icon: GiftIcon },
    { path: '/cash-drawer', name: 'Caja', icon: BanknotesIcon },
    { path: '/reports', name: 'Reportes', icon: ChartBarIcon },
  ],
}

const Sidebar = ({ open, setOpen, role }) => {
  const items = navItems[role] || navItems.admin

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden animate-fade-in"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-card shadow-lg transition-transform duration-300 lg:translate-x-0 lg:static ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-center border-b border-gray-200">
          <h1 className="text-xl font-bold text-primary">MiniMarket Manager</h1>
        </div>
        <nav className="mt-4 flex flex-col gap-1 px-2">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-secondary transition hover:bg-gray-100 touch-target ${
                  isActive ? 'bg-blue-50 text-primary font-medium' : ''
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar