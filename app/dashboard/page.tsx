import { fetchDashboardData } from '@/app/lib/data';
import DashboardCards from '@/app/ui/dashboard/summary-cards';
import { WeeklySalesChart, TransactionTrendChart } from '@/app/ui/dashboard/charts';

export default async function Page() {
  const { cards, charts } = await fetchDashboardData();

  return (
    <main className="w-full space-y-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-pink-600">Dashboard Overview</h1>
        <p className="text-sm text-gray-500">Pantau performa bisnis Babi Pedia minggu ini</p>
      </div>

      {/* 1. Summary Cards */}
      <DashboardCards data={cards} />

      {/* 2. Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        
        {/* Chart Penjualan Mingguan */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-pink-600">Penjualan Mingguan</h3>
            <p className="text-sm text-gray-500">Performa penjualan 7 hari terakhir</p>
          </div>
          <WeeklySalesChart data={charts} />
        </div>

        {/* Chart Tren Transaksi */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-pink-600">Tren Transaksi</h3>
            <p className="text-sm text-gray-500">Jumlah transaksi per hari</p>
          </div>
          <TransactionTrendChart data={charts} />
        </div>

      </div>
    </main>
  );
}