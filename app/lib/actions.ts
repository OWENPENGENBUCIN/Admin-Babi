'use server';
 
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { z } from 'zod';
import postgres from 'postgres';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

const FormSchema = z.object({
  name: z.string().min(1, { message: 'Nama pelanggan harus diisi.' }),
  phone: z.string().min(1, { message: 'Nomor HP harus diisi.' }),
  address: z.string().min(1, { message: 'Alamat harus diisi.' }),
  // Kita set default 0 untuk pelanggan baru
  transaction_frequency: z.coerce.number().default(0),
  total_spent: z.coerce.number().default(0),
});

const CreateCustomer = FormSchema;

export async function createCustomer(formData: FormData) {
  // Validasi data form
  const { name, phone, address } = CreateCustomer.parse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    address: formData.get('address'),
  });

  // Simpan ke Database
  try {
    await sql`
      INSERT INTO customers (name, phone, address, transaction_frequency, total_spent)
      VALUES (${name}, ${phone}, ${address}, 0, 0)
    `;
  } catch (error) {
    console.error('Database Error:', error);
    // Di real app, kita bisa return error state ke form
    throw new Error('Gagal menambahkan pelanggan.'); 
  }

  // Revalidate path agar data tabel ter-update otomatis
  revalidatePath('/dashboard/pelanggan');
  
  redirect('/dashboard/pelanggan');
}