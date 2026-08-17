import { Package, Eye } from "lucide-react";
import type { Order, OrderStatus } from "../../lib/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  Delivered: "bg-green-100 text-green-700 border-green-200",
  Cancelled: "bg-red-100 text-red-600 border-red-200",
  Processing: "bg-blue-100 text-blue-700 border-blue-200",
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
};

interface OrdersPageProps {
  orders: Order[];
  setPage: (p: "shop" | "order-detail") => void;
  setSelectedOrderId: (id: number) => void;
}

export default function OrdersPage({ orders, setPage, setSelectedOrderId }: OrdersPageProps) {
  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-[#e8f5e2] rounded-full flex items-center justify-center mx-auto mb-6">
          <Package className="w-10 h-10 text-[#2d6a4f]" />
        </div>
        <h2 className="text-3xl text-[#1a2e1a] mb-3">No orders yet</h2>
        <p className="text-[#5a7a5a] mb-8">Your orders will appear here after you place them.</p>
        <button onClick={() => setPage("shop")} className="bg-[#2d6a4f] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#245c42] transition-all">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl text-[#1a2e1a] mb-2">My Orders</h2>
      <p className="text-[#5a7a5a] text-sm mb-8">{orders.length} orders total</p>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white border border-[#d0e8c8] rounded-2xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-[#c8832a] font-mono text-sm">{order.trackingNo}</span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${STATUS_STYLES[order.status]}`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-[#5a7a5a] mt-1">{order.date}</p>
              </div>
              <span className="text-xl font-extrabold text-[#c8832a]">KES {order.total.toLocaleString()}</span>
            </div>
            <div className="flex gap-2 mb-3 flex-wrap">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-[#f5f7f2] border border-[#d0e8c8] rounded-xl px-2.5 py-1.5">
                  <img src={item.product.image} alt={item.product.name} className="w-6 h-6 rounded object-cover" />
                  <span className="text-xs text-[#1a2e1a] font-medium">{item.product.name}</span>
                  <span className="text-xs text-[#5a7a5a]">×{item.quantity}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => { setSelectedOrderId(order.id); setPage("order-detail"); }}
              className="flex items-center gap-1.5 text-[#2d6a4f] hover:text-[#1a2e1a] text-sm font-semibold transition-colors"
            >
              <Eye className="w-4 h-4" /> View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
