import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import { Bars3Icon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import BranchSelector from '../common/BranchSelector'

const Header = ({ setSidebarOpen, sidebarOpen }) => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-card px-4 shadow-sm">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="rounded-md p-2 hover:bg-gray-100 touch-target lg:hidden"
      >
        <Bars3Icon className="h-6 w-6 text-secondary" />
      </button>
      <div className="flex items-center gap-4">
        {(user?.role === 'admin_general' || user?.role === 'branch_manager') && <BranchSelector />}
        <div className="flex items-center gap-2">
          <span className="text-sm text-secondary">{user?.name}</span>
          <button
            onClick={() => dispatch(logout())}
            className="rounded-md p-2 hover:bg-gray-100 touch-target"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5 text-secondary" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header