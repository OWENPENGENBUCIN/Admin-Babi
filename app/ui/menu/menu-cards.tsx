'use client'; // <--- WAJIB ADA

import { useState } from 'react';
import { Menu } from '@/app/lib/definitions';
import { formatCurrency } from '@/app/lib/utils';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { deleteMenu } from '@/app/lib/actions';
import Link from 'next/link';
import MenuDetailModal from './detail-modal';

export default function MenuCard({ menu }: { menu: Menu }) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleOpenDetail = () => {
    console.log("Tombol diklik!", menu.id); // Cek di Browser Console (F12)
    setIsDetailOpen(true);
  };

  return (
    <>
      {/* Card Container */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition-all flex flex-col h-full relative">
        
        {/* Header: Nama & Rating */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-pink-600 line-clamp-1">{menu.name}</h3>
        </div>

        {/* Deskripsi */}
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px]">
          {menu.description}
        </p>

        {/* Harga & Terjual */}
        <div className="flex justify-between items-end mb-4 border-b border-gray-50 pb-4">
          <div>
              <p className="text-xs text-gray-400">Harga</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(menu.price)}</p>
          </div>
          <div className="text-right">
              <p className="text-xs text-gray-400">Terjual</p>
              <p className="text-sm font-bold text-green-600">{menu.sold_count}x</p>
          </div>
        </div>

        {/* Bahan Baku Preview */}
        <div className="mb-6">
          <p className="text-xs font-medium text-pink-500 mb-2">Bahan Utama:</p>
          <div className="flex flex-wrap gap-2">
              {menu.recipes && menu.recipes.length > 0 ? (
                  menu.recipes.slice(0, 2).map((r, i) => (
                      <span key={i} className="text-xs bg-pink-50 text-pink-700 px-2 py-1 rounded border border-pink-100">
                         <strong>{r.stock_name}</strong>: {r.amount_needed} {r.unit}
                      </span>
                  ))
              ) : (
                  <span className="text-xs text-gray-400 italic">Belum set resep</span>
              )}
          </div>
        </div>

        {/* Tombol Aksi */}
        <div className="flex gap-2 mt-auto">
            {/* TOMBOL DETAIL */}
            <button 
                type="button" // Pastikan type="button"
                onClick={handleOpenDetail} 
                className="flex-1 flex items-center justify-center gap-1 rounded-lg border border-gray-200 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 transition"
            >
                <Eye className="w-3 h-3" /> Detail
            </button>
            
            <Link 
                href={`/dashboard/menu/${menu.id}/edit`}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600 transition"
            >
                <Pencil className="w-3 h-3" />
            </Link>
            
            {/* Soft Delete */}
            <form action={deleteMenu.bind(null, menu.id)}>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 hover:bg-red-100 hover:border-red-200 transition">
                    <Trash2 className="w-3 h-3" />
                </button>
            </form>
        </div>
      </div>

      {/* MODAL RENDER */}
      {/* Kita letakkan modal diluar div card utama menggunakan React Fragment (<>...</>) */}
      {isDetailOpen && (
        <MenuDetailModal menu={menu} onClose={() => setIsDetailOpen(false)} />
      )}
    </>
  );
}