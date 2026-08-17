import { useState } from "react";
import { Search, Eye, TrendingUp, Package, Users, DollarSign } from "lucide-react";
import type { Order, OrderStatus } from "../../lib/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  Delivered: "bg-green-100 text-green-700 border-green-200",
  Cancelled: "bg-red-100 text-red-600 border-red-200",
  Processing: "bg-blue-100 text-blue-700 border-blue-200",
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
};

interface AdminPageProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  setPage: (p: "shop" | "order-detail") => void;
  setSelectedOrderId: (id: number) => void;
}

export default function AdminPage({ orders, setOrders, setPage, setSelectedOrderId }: AdminPageProps) {
  const [search, setSearch] = useState("");

  const filtered = orders.filter(
    (o) =>
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.trackingNo.toLowerCase().includes(search.toLowerCase()) ||
      o.status.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total: orders.length,
    delivered: orders.filter((o) => o.status === "Delivered").length,
    revenue: orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0),
    customers: new Set(orders.map((o) => o.phone)).size,
  };

  function updateStatus(id: number, status: OrderStatus) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl text-[#1a2e1a]">Orders Dashboard</h2>
          <p className="text-[#5a7a5a] text-sm mt-1">Manage and track all customer orders</p>
        </div>
        <div className="w-10 h-10 bg-[#2d6a4f] rounded-xl flex items-center justify-center">
          <span className="text-white text-lg">🌾</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Orders", value: stats.total, icon: <Package className="w-5 h-5" />, color: "text-[#2d6a4f]", bg: "bg-[#e8f5e2]" },
          { label: "Delivered", value: stats.delivered, icon: <TrendingUp className="w-5 h-5" />, color: "text-green-600", bg: "bg-green-50" },
          { label: "Revenue (KES)", value: `${stats.revenue.toLocaleString()}`, icon: <DollarSign className="w-5 h-5" />, color: "text-[#c8832a]", bg: "bg-amber-50" },
          { label: "Customers", value: stats.customers, icon: <Users className="w-5 h-5" />, color: "text-blue-600", bg: "bg-blue-50" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-[#d0e8c8] rounded-2xl p-5 hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 ${s.bg} ${s.color} rounded-xl flex items-center justify-center mb-3`}>{s.icon}</div>
            <div className="text-2xl font-bold text-[#1a2e1a]">{s.value}</div>
            <div className="text-xs text-[#5a7a5a] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-5">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a7a5a]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tracking number, customer, status…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border input-focus-primary bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* Table — desktop */}
      <div className="hidden md:block bg-white border border-[#d0e8c8] rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#2d6a4f] text-white">
              {["ID", "Customer", "Phone", "Tracking #", "Total (KES)", "Status", "Date", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3.5 text-left font-semibold text-xs uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d0e8c8]">
            {filtered.map((order, i) => (
              <tr key={order.id} className={`hover:bg-[#f5f7f2] transition-colors ${i % 2 === 1 ? "bg-[#fafcf8]" : ""}`}>
                <td className="px-4 py-3.5 font-medium text-[#1a2e1a]">{order.id}</td>
                <td className="px-4 py-3.5 text-[#1a2e1a]">{order.customer}</td>
                <td className="px-4 py-3.5 text-[#5a7a5a] font-mono text-xs">{order.phone}</td>
                <td className="px-4 py-3.5">
                  <span className="bg-amber-50 text-[#c8832a] border border-amber-200 font-bold text-xs px-2.5 py-1 rounded-lg font-mono">
                    {order.trackingNo}
                  </span>
                </td>
                <td className="px-4 py-3.5 font-semibold text-[#1a2e1a]">{order.total.toLocaleString()}</td>
                <td className="px-4 py-3.5">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${STATUS_STYLES[order.status]}`}>
                    {order.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-[#5a7a5a] text-xs">{order.date}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                      className="text-xs border border-[#d0e8c8] rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 cursor-pointer"
                    >
                      {(["Pending", "Processing", "Delivered", "Cancelled"] as OrderStatus[]).map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => { setSelectedOrderId(order.id); setPage("order-detail"); }}
                      className="bg-[#2d6a4f] hover:bg-[#245c42] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 whitespace-nowrap"
                    >
                      <Eye className="w-3 h-3" /> View
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-[#5a7a5a]">
                  No orders match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden space-y-3">
        {filtered.map((order) => (
          <div key={order.id} className="bg-white border border-[#d0e8c8] rounded-2xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-[#1a2e1a]">{order.customer}</p>
                <p className="text-xs text-[#5a7a5a] font-mono">{order.phone}</p>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${STATUS_STYLES[order.status]}`}>
                {order.status.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between text-sm mb-3">
              <span className="bg-amber-50 text-[#c8832a] border border-amber-200 font-bold text-xs px-2.5 py-1 rounded-lg font-mono">
                {order.trackingNo}
              </span>
              <span className="font-bold text-[#c8832a]">KES {order.total.toLocaleString()}</span>
            </div>
            <div className="flex gap-2">
              <select
                value={order.status}
                onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                className="flex-1 text-xs border border-[#d0e8c8] rounded-xl px-2 py-2 bg-white focus:outline-none"
              >
                {(["Pending", "Processing", "Delivered", "Cancelled"] as OrderStatus[]).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <button
                onClick={() => { setSelectedOrderId(order.id); setPage("order-detail"); }}
                className="bg-[#2d6a4f] text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1"
              >
                <Eye className="w-3 h-3" /> View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
