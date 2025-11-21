'use client';

import { formatCurrency } from '@/app/lib/utils';
import { DollarSign, CreditCard, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DashboardCards({ data }: { data: any }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card 
        title="Total Penjualan" 
        value={formatCurrency(data.revenue)} 
        sub="Minggu ini"
        growth={data.revenueGrowth}
        icon={DollarSign}
      />
      <Card 
        title="Total Transaksi" 
        value={`${data.transactions} Transaksi`} 
        sub="Minggu ini"
        growth={data.txGrowth}
        icon={CreditCard}
      />
      <Card 
        title="Pelanggan Aktif" 
        value={`${data.customers} Pelanggan`} 
        sub="Total terdaftar"
        growth={5.2} 
        icon={Users}
      />
      <Card 
        title="Rata-rata Transaksi" 
        value={formatCurrency(data.avgTx)} 
        sub="Per transaksi"
        growth={3.8} 
        icon={TrendingUp}
      />
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Card({ title, value, sub, growth, icon: Icon }: any) {
  const isPositive = growth >= 0;

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
        </div>
        <div className="p-3 bg-pink-50 rounded-full text-pink-600">
            <Icon className="w-6 h-6" />
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">{sub}</span>
        <span className={`flex items-center font-medium ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
            {isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
            {Math.abs(growth).toFixed(1)}%
        </span>
      </div>
    </div>
  );
}