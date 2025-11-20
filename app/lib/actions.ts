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
  name: z.string()
    .trim() 
    .min(1, { message: 'Nama tidak boleh kosong.' }), 
  
  phone: z.string()
    .trim()
    .min(1, { message: 'Nomor HP wajib diisi.' }),
  
  address: z.string()
    .trim()
    .min(1, { message: 'Alamat wajib diisi.' }),
    
  transaction_frequency: z.coerce.number(),
  total_spent: z.coerce.number(),
});

const CreateCustomer = FormSchema;

export type State = {
  errors?: {
    name?: string[];
    phone?: string[];
    address?: string[];
  };
  message?: string | null;
};

export async function createCustomer(prevState: State, formData: FormData) {
  // Validate form fields menggunakan Zod safeParse
  const validatedFields = CreateCustomer.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    address: formData.get('address'),
    transaction_frequency: 0,
    total_spent: 0,
  });

  // Jika validasi gagal, kembalikan error ke Form UI
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Gagal membuat pelanggan. Periksa input Anda.',
    };
  }

  // Jika sukses, ambil datanya
  const { name, phone, address } = validatedFields.data;

  try {
    await sql`
      INSERT INTO customers (name, phone, address, transaction_frequency, total_spent)
      VALUES (${name}, ${phone}, ${address}, 0, 0)
    `;
  } catch (error) {
    return {
      message: 'Database Error: Gagal membuat pelanggan.',
    };
  }

  revalidatePath('/dashboard/pelanggan');
  redirect('/dashboard/pelanggan');
}