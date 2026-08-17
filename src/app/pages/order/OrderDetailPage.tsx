import { ArrowLeft, MapPin, Phone, Mail, Package, Hash } from "lucide-react";
import type { Order, OrderStatus } from "../../lib/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  Delivered: "bg-green-100 text-green-700 border-green-200",
  Cancelled: "bg-red-100 text-red-600 border-red-200",
  Processing: "bg-blue-100 text-blue-700 border-blue-200",
  Pending: "bg-amber-100 text-amber-700 border-amber-200",
};

const STATUS_STEPS: OrderStatus[] = ["Pending", "Processing", "Delivered"];

interface OrderDetailPageProps {
  order: Order;
  goBack: () => void;
}

export default function OrderDetailPage({ order, goBack }: OrderDetailPageProps) {
  const stepIndex = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={goBack} className="flex items-center gap-2 text-[#2d6a4f] hover:text-[#1a2e1a] font-medium text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </button>

      <div className="flex items-start justify-between mb-8 flex-wrap gap-3">
        <div>
          <h2 className="text-3xl text-[#1a2e1a]">Order #{order.id}</h2>
          <p className="text-[#5a7a5a] text-sm mt-1">{order.date}</p>
        </div>
        <span className={`text-sm font-bold px-4 py-2 rounded-full border ${STATUS_STYLES[order.status]}`}>
          {order.status.toUpperCase()}
        </span>
      </div>

      {/* Progress tracker */}
      {order.status !== "Cancelled" && (
        <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6 mb-5">
          <h3 className="font-semibold text-[#1a2e1a] text-sm mb-5">Order Progress</h3>
          <div className="flex items-center gap-0">
            {STATUS_STEPS.map((step, i) => (
              <div key={step} className={`flex items-center ${i < STATUS_STEPS.length - 1 ? "flex-1" : ""}`}>
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                    i <= stepIndex ? "bg-[#2d6a4f] border-[#2d6a4f] text-white" : "border-[#d0e8c8] text-[#5a7a5a]"
                  }`}>
                    {i < stepIndex ? "✓" : i + 1}
                  </div>
                  <span className={`text-xs mt-1.5 font-medium ${i <= stepIndex ? "text-[#2d6a4f]" : "text-[#5a7a5a]"}`}>{step}</span>
                </div>
                {i < STATUS_STEPS.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 mb-4 rounded ${i < stepIndex ? "bg-[#2d6a4f]" : "bg-[#d0e8c8]"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        {/* Customer info */}
        <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6">
          <h3 className="font-semibold text-[#1a2e1a] mb-4">Customer Details</h3>
          <div className="space-y-3">
            <InfoRow icon={<Package className="w-4 h-4" />} label="Name" value={order.customer} />
            <InfoRow icon={<Phone className="w-4 h-4" />} label="Phone" value={order.phone} mono />
            {order.email && <InfoRow icon={<Mail className="w-4 h-4" />} label="Email" value={order.email} />}
            <InfoRow icon={<MapPin className="w-4 h-4" />} label="Location" value={order.location} />
            <InfoRow icon={<Hash className="w-4 h-4" />} label="Tracking" value={order.trackingNo} mono />
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6">
          <h3 className="font-semibold text-[#1a2e1a] mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-[#5a7a5a]">{item.product.name} × {item.quantity}</span>
                <span className="font-medium text-[#1a2e1a]">KES {item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#d0e8c8] pt-3 flex justify-between items-center">
            <span className="font-bold text-[#1a2e1a]">Total Paid</span>
            <span className="text-2xl font-extrabold text-[#c8832a]">KES {order.total}</span>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6">
        <h3 className="font-semibold text-[#1a2e1a] mb-4 flex items-center gap-2">
          🛒 Ordered Items ({order.items.length})
        </h3>
        <div className="space-y-4">
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-4 p-3 bg-[#f5f7f2] rounded-xl">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#e8f5e2] shrink-0">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-['DM_Serif_Display'] text-[#1a2e1a] text-lg leading-tight">{item.product.name}</h4>
                <p className="text-xs text-[#5a7a5a] mt-0.5">{item.product.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-[#5a7a5a]">Qty: <strong>{item.quantity}</strong> × KES {item.product.price}</span>
                  <span className="font-bold text-[#c8832a]">KES {item.product.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, mono }: { icon: React.ReactNode; label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-[#2d6a4f] mt-0.5 shrink-0">{icon}</div>
      <div>
        <p className="text-xs text-[#5a7a5a] font-medium">{label}</p>
        <p className={`text-[#1a2e1a] font-semibold text-sm ${mono ? "font-mono" : ""}`}>{value}</p>
      </div>
    </div>
  );
}
