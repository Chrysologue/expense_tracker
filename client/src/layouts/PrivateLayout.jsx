import { Outlet } from 'react-router'
import Sidebar from '../components/user/Sidebar'

export default function PrivateLayout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 bg-gray-50 p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}
