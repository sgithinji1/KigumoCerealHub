import { ShoppingCart, Wheat, Package, LayoutDashboard, Store } from "lucide-react";
import type { Page } from "../lib/types";

interface NavbarProps {
  page: Page;
  setPage: (p: Page) => void;
  cartCount: number;
}

export default function Navbar({ page, setPage, cartCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#2d6a4f] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => setPage("shop")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 bg-[#c8832a] rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Wheat className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <span className="font-['DM_Serif_Display'] text-white text-xl leading-none block">KigumoCerealHub</span>
              <span className="text-[#a8d5b5] text-[10px] font-medium tracking-widest uppercase">Rice · Beans · Flour · Spices</span>
            </div>
          </button>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1">
            <NavBtn active={page === "shop"} onClick={() => setPage("shop")} icon={<Store className="w-4 h-4" />} label="Shop" />
            <NavBtn active={page === "orders"} onClick={() => setPage("orders")} icon={<Package className="w-4 h-4" />} label="My Orders" />
            <NavBtn active={page === "admin"} onClick={() => setPage("admin")} icon={<LayoutDashboard className="w-4 h-4" />} label="Admin" />
          </nav>

          {/* Cart */}
          <button
            onClick={() => setPage("cart")}
            className="relative flex items-center gap-2 bg-[#c8832a] hover:bg-[#b5721f] text-white px-4 py-2 rounded-xl font-semibold text-sm transition-all hover:shadow-lg active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-[#2d6a4f] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex gap-1 pb-2 pt-0.5 overflow-x-auto">
          <NavBtn active={page === "shop"} onClick={() => setPage("shop")} icon={<Store className="w-3.5 h-3.5" />} label="Shop" small />
          <NavBtn active={page === "orders"} onClick={() => setPage("orders")} icon={<Package className="w-3.5 h-3.5" />} label="My Orders" small />
          <NavBtn active={page === "admin"} onClick={() => setPage("admin")} icon={<LayoutDashboard className="w-3.5 h-3.5" />} label="Admin" small />
        </div>
      </div>
    </header>
  );
}

function NavBtn({ active, onClick, icon, label, small }: {
  active: boolean; onClick: () => void; icon: React.ReactNode; label: string; small?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap ${small ? "text-xs" : "text-sm"} ${
        active
          ? "bg-white/20 text-white"
          : "text-[#a8d5b5] hover:text-white hover:bg-white/10"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
