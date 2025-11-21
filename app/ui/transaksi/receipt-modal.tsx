'use client';

import { Transaction } from '@/app/lib/definitions';
import { formatCurrency, formatDate } from '@/app/lib/utils';
import { X, Printer } from 'lucide-react';

export default function ReceiptModal({ 
  transaction, 
  onClose 
}: { 
  transaction: Transaction; 
  onClose: () => void 
}) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      {/* Overlay click to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="relative w-full max-w-sm bg-white shadow-2xl overflow-hidden rounded-sm">
        
        {/* Header Struk (Gerigi Kertas Style - Opsional visual CSS) */}
        <div className="bg-pink-600 p-4 text-white flex justify-between items-center">
            <h3 className="font-bold">Detail Transaksi</h3>
            <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>

        {/* Konten Struk */}
        <div className="p-6 bg-white font-mono text-sm text-gray-700">
            
            {/* Toko Info */}
            <div className="text-center mb-6 border-b border-dashed border-gray-300 pb-4">
                <h2 className="text-xl font-bold text-pink-600 mb-1">Babi Pedia</h2>
                <p className="text-xs text-gray-500">Jl. Kuliner No. 88, Surakarta</p>
                <p className="text-xs text-gray-500">Telp: 0812-3456-7890</p>
            </div>

            {/* Info Transaksi */}
            <div className="mb-4 space-y-1 text-xs">
                <div className="flex justify-between">
                    <span>ID:</span>
                    <span className="font-bold">{transaction.id}</span>
                </div>
                <div className="flex justify-between">
                    <span>Tanggal:</span>
                    <span>{formatDate(transaction.date)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Plg:</span>
                    <span>{transaction.customer_name}</span>
                </div>
            </div>

            {/* Table Item (Dashed Border) */}
            <div className="border-t border-dashed border-gray-300 py-2 mb-2">
                {transaction.items?.map((item, idx) => (
                    <div key={idx} className="mb-2 last:mb-0">
                        <div className="font-bold truncate">{item.menu_name}</div>
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>{item.quantity} x {formatCurrency(item.price)}</span>
                            <span className="text-gray-800">{formatCurrency(item.subtotal)}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Total */}
            <div className="border-t border-dashed border-gray-300 pt-3 mb-6">
                <div className="flex justify-between text-lg font-bold">
                    <span>TOTAL</span>
                    <span>{formatCurrency(transaction.total_amount)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Metode:</span>
                    <span>Tunai / QRIS</span>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center text-xs text-gray-400 mt-4">
                <p>Terima kasih atas kunjungan Anda!</p>
                <p>Simpan struk ini sebagai bukti pembayaran.</p>
            </div>

        </div>

        {/* Action Button */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center">
            <button 
                onClick={() => window.print()} 
                className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition text-sm"
            >
                <Printer className="w-4 h-4" /> Cetak Struk
            </button>
        </div>
      </div>
    </div>
  );
}