'use client';

import { useState, useMemo } from 'react';
import { useActionState } from 'react';
import { createTransaction } from '@/app/lib/actions';
import { Menu } from '@/app/lib/definitions';
import { formatCurrency } from '@/app/lib/utils';
import { ShoppingCart, Plus, Minus, User, Search, Utensils } from 'lucide-react';
import Link from 'next/link';

type CartItem = Menu & { quantity: number };

export default function POSTransaction({ menus, customers }: { menus: Menu[], customers: {id: string, name: string}[] }) {
  const [state, formAction] = useActionState(createTransaction, null);
  
  // State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState('');

  // Filter menu berdasarkan search
  const filteredMenus = menus.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Hitung Total
  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  // Logic Add to Cart
  const addToCart = (menu: Menu) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === menu.id);
      if (existing) {
        // Jika sudah ada, tambah qty +1
        return prev.map(item => 
          item.id === menu.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Jika belum ada, masukkan baru
      return [...prev, { ...menu, quantity: 1 }];
    });
  };

  // Logic Kurangi Qty
  const decreaseQty = (id: string) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          return { ...item, quantity: Math.max(0, item.quantity - 1) };
        }
        return item;
      }).filter(item => item.quantity > 0); // Hapus jika 0
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-120px)]">
      
      {/* BAGIAN KIRI: KATALOG MENU */}
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100 flex gap-2">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Cari menu..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-pink-500"
                />
            </div>
        </div>

        {/* Grid Menu */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {filteredMenus.map(menu => (
                    <button 
                        key={menu.id}
                        onClick={() => addToCart(menu)}
                        className="flex flex-col text-left bg-white p-3 rounded-xl border border-gray-200 hover:border-pink-500 hover:shadow-md transition group"
                    >
                        <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 mb-2 group-hover:bg-pink-600 group-hover:text-white transition">
                            <Utensils className="w-4 h-4" />
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm line-clamp-1">{menu.name}</h3>
                        <p className="text-pink-600 font-bold text-sm mt-auto">{formatCurrency(menu.price)}</p>
                    </button>
                ))}
            </div>
            {filteredMenus.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <p>Menu tidak ditemukan</p>
                </div>
            )}
        </div>
      </div>


      {/* BAGIAN KANAN: KERANJANG (CART) */}
      <div className="w-full lg:w-[350px] flex flex-col bg-white rounded-xl shadow-lg border border-gray-100 h-full">
        <form action={formAction} className="flex flex-col h-full">
            
            {/* Header Cart */}
            <div className="p-4 border-b border-gray-100 bg-pink-600 text-white rounded-t-xl">
                <h2 className="font-bold flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" /> Keranjang Pesanan
                </h2>
            </div>

            {/* Customer Selector */}
            <div className="p-4 border-b border-gray-100 bg-gray-50">
                <label className="text-xs font-bold text-gray-500 mb-1 block">Pelanggan</label>
                <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select 
                        name="customerId"
                        value={selectedCustomer}
                        onChange={(e) => setSelectedCustomer(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-pink-500 bg-white"
                    >
                        <option value="">Umum / Guest</option>
                        {customers.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                    <div className="text-center py-10 text-gray-400 italic text-sm">
                        Keranjang masih kosong.<br/>Pilih menu di sebelah kiri.
                    </div>
                ) : (
                    cart.map(item => (
                        <div key={item.id} className="flex justify-between items-start border-b border-dashed border-gray-100 pb-3">
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                                <p className="text-xs text-gray-500">{formatCurrency(item.price)}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                                    <button type="button" onClick={() => decreaseQty(item.id)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm hover:text-red-500">
                                        <Minus className="w-3 h-3" />
                                    </button>
                                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                    <button type="button" onClick={() => addToCart(item)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm hover:text-green-500">
                                        <Plus className="w-3 h-3" />
                                    </button>
                                </div>
                                <div className="text-sm font-bold text-gray-700">
                                    {formatCurrency(item.price * item.quantity)}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Error Message */}
            {state?.message && (
                <div className="px-4 py-2 bg-red-50 text-red-500 text-xs font-bold border-t border-red-100">
                    ⚠️ {state.message}
                </div>
            )}

            {/* Footer Summary & Checkout */}
            <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-500 font-medium">Total Tagihan</span>
                    <span className="text-2xl font-bold text-pink-600">{formatCurrency(totalAmount)}</span>
                </div>

                {/* Hidden Inputs untuk dikirim ke Server Action */}
                <input type="hidden" name="items" value={JSON.stringify(cart)} />
                <input type="hidden" name="totalAmount" value={totalAmount} />

                <div className="grid grid-cols-2 gap-3">
                    <Link href="/dashboard/transaksi" className="flex items-center justify-center py-3 rounded-xl bg-white border border-gray-300 text-gray-600 font-bold hover:bg-gray-100">
                        Batal
                    </Link>
                    <button 
                        type="submit" 
                        disabled={cart.length === 0}
                        className="flex items-center justify-center py-3 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Proses Bayar
                    </button>
                </div>
            </div>
        </form>
      </div>
    </div>
  );
}