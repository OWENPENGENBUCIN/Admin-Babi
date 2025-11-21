import Link from 'next/link';
import { PlusIcon } from '@heroicons/react/24/outline';
import { fetchStocks, fetchStockCounts } from '@/app/lib/data';
import StocksTable from '@/app/ui/stok/table';
import StockCards from '@/app/ui/stok/cards';
import Search from '@/app/ui/search';

export default async function Page(props: { searchParams?: Promise<{ query?: string }> }) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';

  const [stocks, counts] = await Promise.all([
    fetchStocks(query),
    fetchStockCounts(),
  ]);

  return (
    <div className="w-full space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-pink-600">Stok Bahan Baku</h1>
        <Link
          href="/dashboard/stok/create"
          className="flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-500"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Tambah Bahan</span>
        </Link>
      </div>

      {/* Cards */}
      <StockCards counts={counts} />

      {/* Filter & Search */}
      <div className="mt-4 flex items-center justify-between gap-2 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <Search placeholder="Cari nama bahan..." />
        
        {/* Dropdown Filter Status (UI Only) */}
        <select className="rounded-md border border-gray-200 py-2 px-4 text-sm text-gray-600">
            <option>Semua Status</option>
            <option>Aman</option>
            <option>Rendah</option>
            <option>Kritis</option>
        </select>
      </div>

      {/* Table */}
      <StocksTable stocks={stocks} />
    </div>
  );
}