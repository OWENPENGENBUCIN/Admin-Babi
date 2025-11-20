// File: app/ui/dashboard/topnav.tsx
import Link from "next/link";
import NavLinks from "@/app/ui/dashboard/nav-links";
import { PowerIcon } from "@heroicons/react/24/outline";
import { signOut } from "@/auth";

// Server Action: wajib di server untuk Auth.js v5
async function signOutAction() {
  "use server";
  await signOut({ redirectTo: "/" }); // sesuaikan jika perlu ke "/login"
}

export default function TopNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-rose-200/40 bg-gradient-to-r from-pink-500 to-rose-500/95 backdrop-blur">
      {/* Top Bar - hanya berisi brand dan signout */}
      <div className="mx-auto max-w-7xl px-3 py-3 md:px-6">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link href="/" aria-label="Dashboard" className="flex items-center gap-2 text-white">
            <div className="flex flex-col">
              <strong className="text-lg md:text-xl">Inventory</strong>
              <span className="text-xs md:text-sm opacity-90 mt-1">Sistem Inventory apalah apalah</span>
            </div>
          </Link>

          {/* Sign Out */}
          <form action={signOutAction} className="ml-auto">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              title="Sign Out"
            >
              <PowerIcon className="h-5 w-5" aria-hidden="true" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </form>
        </div>
      </div>

      {/* Nav Container - putih dan terpisah */}
      <div className="bg-white border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-3 py-2 md:px-6">
          <NavLinks />
        </div>
      </div>
    </header>
  );
}