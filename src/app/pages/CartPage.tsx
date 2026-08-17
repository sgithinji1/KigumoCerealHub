import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import type { CartItem } from "../lib/types";

interface CartPageProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setPage: (p: "shop" | "checkout") => void;
}

export default function CartPage({ cart, setCart, setPage }: CartPageProps) {
  const total = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);

  function update(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i) => i.product.id === id ? { ...i, quantity: i.quantity + delta } : i)
        .filter((i) => i.quantity > 0)
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-[#e8f5e2] rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-[#2d6a4f]" />
        </div>
        <h2 className="text-3xl text-[#1a2e1a] mb-3">Your cart is empty</h2>
        <p className="text-[#5a7a5a] mb-8">Add some products from the shop to get started.</p>
        <button
          onClick={() => setPage("shop")}
          className="bg-[#2d6a4f] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#245c42] transition-all hover:shadow-lg"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => setPage("shop")} className="flex items-center gap-2 text-[#2d6a4f] hover:text-[#1a2e1a] font-medium text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </button>

      <h2 className="text-3xl text-[#1a2e1a] mb-8">Your Cart</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {cart.map((item) => (
            <div key={item.product.id} className="bg-white border border-[#d0e8c8] rounded-2xl p-4 flex gap-4 hover:shadow-md transition-shadow">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#e8f5e2] shrink-0">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-['DM_Serif_Display'] text-[#1a2e1a] text-lg leading-tight">{item.product.name}</h3>
                    <p className="text-[#5a7a5a] text-xs mt-0.5">{item.product.unit}</p>
                  </div>
                  <button onClick={() => update(item.product.id, -item.quantity)} className="text-[#5a7a5a] hover:text-red-500 transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 bg-[#f5f7f2] border border-[#d0e8c8] rounded-xl px-2">
                    <button onClick={() => update(item.product.id, -1)} className="p-1.5 hover:text-[#2d6a4f] transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-semibold text-sm w-6 text-center">{item.quantity}</span>
                    <button onClick={() => update(item.product.id, 1)} className="p-1.5 hover:text-[#2d6a4f] transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[#c8832a] font-bold text-lg">KES {item.product.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#d0e8c8] rounded-2xl p-6 sticky top-24">
            <h3 className="font-['DM_Serif_Display'] text-xl text-[#1a2e1a] mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm text-[#5a7a5a]">
                  <span>{item.product.name} × {item.quantity}</span>
                  <span>KES {item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[#d0e8c8] pt-3 mb-2">
              <div className="flex justify-between text-sm text-[#5a7a5a]">
                <span>Delivery</span>
                <span className={total >= 500 ? "text-[#2d6a4f] font-semibold" : ""}>
                  {total >= 500 ? "FREE" : "KES 50"}
                </span>
              </div>
            </div>
            <div className="border-t border-[#d0e8c8] pt-3 flex justify-between items-center mb-6">
              <span className="font-bold text-[#1a2e1a]">Total</span>
              <span className="text-2xl font-extrabold text-[#c8832a]">KES {total >= 500 ? total : total + 50}</span>
            </div>
            {total < 500 && (
              <p className="text-xs text-[#5a7a5a] bg-[#e8f5e2] rounded-xl p-3 mb-4 text-center">
                Add KES {500 - total} more to get <strong className="text-[#2d6a4f]">free delivery</strong>!
              </p>
            )}
            <button
              onClick={() => setPage("checkout")}
              className="w-full bg-[#2d6a4f] hover:bg-[#245c42] text-white font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg active:scale-95"
            >
              Proceed to Checkout
            </button>
            <button onClick={() => setPage("shop")} className="w-full mt-2 text-[#5a7a5a] hover:text-[#2d6a4f] text-sm py-2 transition-colors">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
