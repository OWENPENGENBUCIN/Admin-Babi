// app/lib/data.ts

import postgres from 'postgres';
import { Customer } from '@/app/lib/definitions';
import { getCustomerStatus } from './utils'; // Pastikan import utils
import { unstable_noStore as noStore } from 'next/cache';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function fetchCustomers(
  sortOrder: 'asc' | 'desc' = 'desc',
  query: string = ''
) {
  noStore();

  try {
    const direction = sortOrder === 'asc' ? sql`ASC` : sql`DESC`;

    // Format query string untuk pencarian SQL (ILIKE = case insensitive)
    const searchPattern = `%${query}%`;

    const data = await sql<Customer[]>`
      SELECT
        id,
        name,
        phone,
        address,
        transaction_frequency,
        total_spent
      FROM customers
      WHERE
        name ILIKE ${searchPattern} OR
        phone ILIKE ${searchPattern} OR
        address ILIKE ${searchPattern}
      ORDER BY transaction_frequency ${direction}
    `;

    return data;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch customer data.');
  }
}

export async function fetchCustomerCounts() {
  noStore();
  try {
    // Ambil hanya frekuensi untuk efisiensi
    const data = await sql<{ transaction_frequency: number }[]>`
      SELECT transaction_frequency FROM customers
    `;

    // Hitung manual berdasarkan logic di utils.ts agar konsisten
    const counts = {
      hot: 0,
      warm: 0,
      cool: 0,
      cold: 0,
    };

    data.forEach((customer) => {
      const status = getCustomerStatus(customer.transaction_frequency);
      counts[status]++; // increment counter
    });

    return counts;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch card data.');
  }
}