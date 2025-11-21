import postgres from 'postgres';

const connectionString = process.env.POSTGRES_URL;

// --- DEBUGGING BLOCK ---
if (!connectionString) {
  // Kita lempar Error keras agar muncul di Logs Vercel
  throw new Error(`
    FATAL ERROR: POSTGRES_URL tidak ditemukan atau KOSONG!
    Pastikan Anda sudah:
    1. Menambahkan POSTGRES_URL di Vercel > Settings > Environment Variables.
    2. Mencentang opsi 'Production', 'Preview', dan 'Development'.
    3. Melakukan REDEPLOY setelah menyimpan variabel.
  `);
}
// -----------------------

const sql = postgres(connectionString, { 
  ssl: 'require' 
});

export default sql;