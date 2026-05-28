import { useEffect, useState } from 'react'
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { dashboardAPI } from '../api/endpoints/dashboard'
import { Loader } from '../components/common/Loader'
import { Card } from '../components/common/Card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const { currentBranch } = useAppSelector((state) => state.branch)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (currentBranch?._id) {
      dashboardAPI.getCharts(currentBranch._id).then(res => {
        setData(res.data)
        setLoading(false)
      }).catch(() => setLoading(false))
    }
  }, [currentBranch])

  if (loading) return <Loader />

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card title="Ventas hoy" value={`$${data?.todaySales?.toLocaleString() || 0}`} />
        <Card title="Tickets pendientes" value={data?.pendingTickets || 0} />
        <Card title="Stock bajo" value={data?.lowStockCount || 0} />
        <Card title="Clientes morosos" value={data?.delinquentCustomers || 0} />
      </div>
      <div className="card">
        <h2 className="mb-4 text-lg font-semibold text-primary">Ventas últimos 7 días</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.weeklySales || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Dashboard