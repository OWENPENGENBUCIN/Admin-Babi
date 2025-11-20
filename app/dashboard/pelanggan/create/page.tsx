import Form from '@/app/ui/pelanggan/create-form';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default async function Page() {
  return (
    <main>
        {/* Breadcrumbs Sederhana */}
        <div className="flex items-center text-sm text-gray-500 mb-6">
            <Link href="/dashboard/pelanggan" className="hover:text-pink-600">Pelanggan</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-pink-600 font-medium">Tambah Baru</span>
        </div>

        <h1 className="mb-8 text-2xl font-bold text-gray-900">
            Tambah Pelanggan Baru
        </h1>
        
        {/* Panggil Component Form */}
        <Form />
    </main>
  );
}