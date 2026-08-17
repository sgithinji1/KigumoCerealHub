import { useState } from "react";
import Navbar from "../components/Navbar";
import ShopPage from "../pages/ShopPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import AdminPage from "../pages/admin/AdminPage";
import OrderDetailPage from "../pages/order/OrderDetailPage";
import OrdersPage from "../pages/order/OrdersPage";
import type { CartItem, Order, Page } from "../lib/types";
import { initialOrders } from "../lib/data";

export default function App() {
  const [page, setPage] = useState<Page>("shop");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const selectedOrder = orders.find((o) => o.id === selectedOrderId);

  function navigate(p: Page) {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#f5f7f2]">
      <Navbar page={page} setPage={navigate} cartCount={cartCount} />

      <main>
        {page === "shop" && (
          <ShopPage cart={cart} setCart={setCart} setPage={(p) => navigate(p as Page)} />
        )}
        {page === "cart" && (
          <CartPage cart={cart} setCart={setCart} setPage={(p) => navigate(p as Page)} />
        )}
        {page === "checkout" && (
          <CheckoutPage
            cart={cart}
            setCart={setCart}
            setPage={(p) => navigate(p as Page)}
            orders={orders}
            setOrders={setOrders}
          />
        )}
        {page === "orders" && (
          <OrdersPage
            orders={orders}
            setPage={(p) => navigate(p as Page)}
            setSelectedOrderId={setSelectedOrderId}
          />
        )}
        {page === "admin" && (
          <AdminPage
            orders={orders}
            setOrders={setOrders}
            setPage={(p) => navigate(p as Page)}
            setSelectedOrderId={setSelectedOrderId}
          />
        )}
        {page === "order-detail" && selectedOrder && (
          <OrderDetailPage
            order={selectedOrder}
            goBack={() => navigate(page === "order-detail" ? (selectedOrder ? "admin" : "orders") : "orders")}
          />
        )}
      </main>

      <footer className="border-t border-[#d0e8c8] mt-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-['DM_Serif_Display'] text-[#1a2e1a] text-lg mb-2">KigumoCerealHub</h4>
              <p className="text-[#5a7a5a] text-sm leading-relaxed">
                Nairobi's trusted source for premium rice, beans, lentils, flour and spices — delivered fresh to your door.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-[#1a2e1a] text-sm mb-3">Quick Links</h5>
              <div className="space-y-2">
                {[["Shop", "shop"], ["My Orders", "orders"], ["Admin", "admin"]].map(([label, p]) => (
                  <button key={p} onClick={() => navigate(p as Page)} className="block text-[#5a7a5a] hover:text-[#2d6a4f] text-sm transition-colors">
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-semibold text-[#1a2e1a] text-sm mb-3">Contact Us</h5>
              <div className="space-y-1 text-sm text-[#5a7a5a]">
                <p>📞 0700 123 456</p>
                <p>📧 hello@kigumocereal.co.ke</p>
                <p>📍 Nairobi, Kenya</p>
              </div>
            </div>
          </div>
          <div className="border-t border-[#d0e8c8] pt-4 text-center text-xs text-[#5a7a5a]">
            © 2026 KigumoCerealHub. Grown in Kenya, delivered with love. 🌾
          </div>
        </div>
      </footer>
    </div>
  );
}
