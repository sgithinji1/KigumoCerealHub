import { useState } from "react";
import { ArrowLeft, CheckCircle, MapPin, Phone, Mail, User } from "lucide-react";
import type { CartItem, Order } from "../lib/types";
import { initialOrders } from "../lib/data";

interface CheckoutPageProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setPage: (p: "shop" | "cart" | "orders") => void;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

export default function CheckoutPage({ cart, setCart, setPage, orders, setOrders }: CheckoutPageProps) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", area: "" });
  const [payment, setPayment] = useState<"mpesa" | "cod">("cod");
  const [submitted, setSubmitted] = useState(false);
  const [trackingNo, setTrackingNo] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const delivery = total >= 500 ? 0 : 50;
  const grandTotal = total + delivery;

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.phone.match(/^0[17]\d{8}$/)) e.phone = "Enter a valid Kenyan phone (e.g. 0712345678)";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.area.trim()) e.area = "Area / estate is required";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const nextId = Math.max(...orders.map((o) => o.id), 0) + 1;
    const tracking = `KGCH-${String(nextId).padStart(4, "0")}`;
    const newOrder: Order = {
      id: nextId,
      trackingNo: tracking,
      customer: form.name,
      phone: form.phone,
      location: form.area,
      email: form.email,
      total: grandTotal,
      status: "Pending",
      date: new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
      items: cart.map((i) => ({ product: i.product, quantity: i.quantity })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setTrackingNo(tracking);
    setCart([]);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-[#e8f5e2] rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-[#2d6a4f]" />
        </div>
        <h2 className="text-3xl text-[#1a2e1a] mb-2">Order Placed!</h2>
        <p className="text-[#5a7a5a] mb-4">
          Thank you, <strong>{form.name}</strong>. Your order has been received.
        </p>
        <div className="bg-[#e8f5e2] border border-[#d0e8c8] rounded-2xl p-5 mb-6 inline-block">
          <p className="text-xs text-[#5a7a5a] mb-1">Tracking Number</p>
          <p className="text-2xl font-bold text-[#2d6a4f] font-mono">{trackingNo}</p>
        </div>
        <p className="text-sm text-[#5a7a5a] mb-8">
          We will call <strong>{form.phone}</strong> to confirm delivery to <strong>{form.area}</strong>.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <button onClick={() => setPage("orders")} className="bg-[#2d6a4f] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#245c42] transition-all">
            Track My Order
          </button>
          <button onClick={() => setPage("shop")} className="border border-[#d0e8c8] text-[#5a7a5a] hover:text-[#2d6a4f] font-semibold px-6 py-3 rounded-xl transition-all">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => setPage("cart")} className="flex items-center gap-2 text-[#2d6a4f] hover:text-[#1a2e1a] font-medium text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </button>

      <h2 className="text-3xl text-[#1a2e1a] mb-8">Delivery Details</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-5">
          <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6">
            <h3 className="font-semibold text-[#1a2e1a] mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-[#2d6a4f]" /> Contact Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="e.g. Jane Wambui" error={errors.name} icon={<User className="w-4 h-4" />} />
              <Field label="Phone *" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="0712345678" error={errors.phone} icon={<Phone className="w-4 h-4" />} />
            </div>
            <div className="mt-4">
              <Field label="Email (optional)" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="jane@email.com" icon={<Mail className="w-4 h-4" />} />
            </div>
          </div>

          <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6">
            <h3 className="font-semibold text-[#1a2e1a] mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#2d6a4f]" /> Delivery Address
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Street / House *" value={form.address} onChange={(v) => setForm({ ...form, address: v })} placeholder="e.g. 14 Ngong Road, Apt 3A" error={errors.address} />
              <Field label="Area / Estate *" value={form.area} onChange={(v) => setForm({ ...form, area: v })} placeholder="e.g. Westlands" error={errors.area} />
            </div>
          </div>

          <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6">
            <h3 className="font-semibold text-[#1a2e1a] mb-4">Payment Method</h3>
            <div className="space-y-3">
              <PaymentOption
                id="cod"
                selected={payment === "cod"}
                onChange={() => setPayment("cod")}
                icon="💵"
                title="Cash on Delivery (Nairobi)"
                desc="Pay when your order arrives at your door"
              />
              <PaymentOption
                id="mpesa"
                selected={payment === "mpesa"}
                onChange={() => setPayment("mpesa")}
                icon="📱"
                title="M-Pesa Till Number"
                desc="Coming soon — we're setting up our Lipa Na M-Pesa"
                disabled
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#2d6a4f] hover:bg-[#245c42] text-white font-semibold py-4 rounded-xl transition-all hover:shadow-lg active:scale-95 text-base"
          >
            ✓ Place Order (KES {grandTotal})
          </button>
        </form>

        {/* Summary panel */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6 sticky top-24">
            <h3 className="font-['DM_Serif_Display'] text-xl text-[#1a2e1a] mb-4">Order ({cart.length} items)</h3>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#e8f5e2] shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1a2e1a] truncate">{item.product.name}</p>
                    <p className="text-xs text-[#5a7a5a]">× {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#c8832a] whitespace-nowrap">KES {item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#d0e8c8] pt-3 space-y-2 text-sm text-[#5a7a5a]">
              <div className="flex justify-between">
                <span>Subtotal</span><span>KES {total}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className={delivery === 0 ? "text-[#2d6a4f] font-semibold" : ""}>{delivery === 0 ? "FREE" : `KES ${delivery}`}</span>
              </div>
            </div>
            <div className="border-t border-[#d0e8c8] mt-3 pt-3 flex justify-between items-center">
              <span className="font-bold text-[#1a2e1a]">Total</span>
              <span className="text-2xl font-extrabold text-[#c8832a]">KES {grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, error, icon }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; error?: string; icon?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#5a7a5a] mb-1.5 uppercase tracking-wide">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5a7a5a]">{icon}</span>}
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full ${icon ? "pl-9" : "pl-3"} pr-3 py-2.5 rounded-xl border text-sm transition-colors outline-none focus:ring-2 focus:ring-[#2d6a4f]/30 ${
            error ? "border-red-400 bg-red-50" : "input-focus-checkout"
          }`}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

function PaymentOption({ id, selected, onChange, icon, title, desc, disabled }: {
  id: string; selected: boolean; onChange: () => void;
  icon: string; title: string; desc: string; disabled?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
        disabled ? "opacity-50 cursor-not-allowed" :
        selected ? "border-[#2d6a4f] bg-[#e8f5e2]" : "border-[#d0e8c8] hover:border-[#2d6a4f]/50"
      }`}
    >
      <input type="radio" id={id} name="payment" checked={selected} onChange={onChange} disabled={disabled} className="mt-0.5 accent-[#2d6a4f]" />
      <span className="text-xl">{icon}</span>
      <div>
        <p className="font-semibold text-sm text-[#1a2e1a]">{title}</p>
        <p className="text-xs text-[#5a7a5a]">{desc}</p>
      </div>
    </label>
  );
}
