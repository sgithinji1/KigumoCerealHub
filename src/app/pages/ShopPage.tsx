import { useState } from "react";
import { ShoppingCart, Star, Sparkles, TrendingUp, Package } from "lucide-react";
import { products } from "../lib/data";
import type { Category, CartItem, Product } from "../lib/types";

const CATEGORIES: Category[] = ["All Products", "Rice", "Legumes & Pulses", "Flour & Milled Products", "Herbs & Spices"];


const BADGE_COLORS: Record<string, string> = {
  "Best Seller": "bg-[#c8832a] text-white",
  Popular: "bg-[#2d6a4f] text-white",
  New: "bg-blue-500 text-white",
  Staple: "bg-amber-100 text-amber-800",
};

interface ShopPageProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  setPage: (p: "cart") => void;
}

export default function ShopPage({ cart, setCart, setPage }: ShopPageProps) {
  const [category, setCategory] = useState<Category>("All Products");
  const [added, setAdded] = useState<Set<number>>(new Set());

  const filtered = category === "All Products" ? products : products.filter((p) => p.category === category);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
    setAdded((prev) => new Set(prev).add(product.id));
    setTimeout(() => setAdded((prev) => { const s = new Set(prev); s.delete(product.id); return s; }), 1500);
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#2d6a4f]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1635843115775-286b807d4a51?w=1400&h=500&fit=crop&auto=format)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#1a3d2b]/80 to-[#2d6a4f]/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#c8832a]/20 border border-[#c8832a]/40 text-[#f5c98a] text-sm font-medium px-3 py-1 rounded-full mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Nairobi's Finest Cereals
            </div>
            <h1 className="text-4xl md:text-5xl text-white leading-tight mb-4">
              Farm Fresh Grains<br />
              <span className="text-[#c8832a]">Delivered to You</span>
            </h1>
            <p className="text-[#a8d5b5] text-lg mb-8 max-w-md">
              Premium rice, beans, lentils, flours and spices sourced directly from Kenyan farms. Quality you can taste, prices you'll love.
            </p>
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-[#c8832a] hover:bg-[#b5721f] text-white font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-lg active:scale-95"
              >
                Shop Now
              </button>
              <div className="flex items-center gap-2 text-[#a8d5b5] text-sm font-medium bg-white/10 px-4 py-3 rounded-xl">
                <Package className="w-4 h-4" />
                Free delivery in Nairobi over KES 500
              </div>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-3 gap-3">
            {[
              { label: "Products", value: "50+", icon: <Package className="w-5 h-5" /> },
              { label: "Happy Customers", value: "2,400+", icon: <Star className="w-5 h-5" /> },
              { label: "Orders Delivered", value: "8,000+", icon: <TrendingUp className="w-5 h-5" /> },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center">
                <div className="text-[#c8832a] flex justify-center mb-1">{stat.icon}</div>
                <div className="text-white text-2xl font-bold font-['Outfit']">{stat.value}</div>
                <div className="text-[#a8d5b5] text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category filter */}
      <div className="sticky top-16 z-40 bg-[#f5f7f2]/95 backdrop-blur-sm border-b border-[#d0e8c8] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  category === cat
                    ? "bg-[#2d6a4f] text-white shadow-md"
                    : "bg-white text-[#5a7a5a] border border-[#d0e8c8] hover:border-[#2d6a4f] hover:text-[#2d6a4f]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-3xl text-[#1a2e1a]">Our Products</h2>
            <p className="text-[#5a7a5a] text-sm mt-1">Prices in KES · {filtered.length} items</p>
          </div>
          {cart.length > 0 && (
            <button
              onClick={() => setPage("cart")}
              className="flex items-center gap-2 bg-[#c8832a] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#b5721f] transition-all hover:shadow"
            >
              <ShoppingCart className="w-4 h-4" />
              View Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={() => addToCart(product)}
              justAdded={added.has(product.id)}
            />
          ))}
        </div>
      </section>

      {/* Trust section */}
      <section className="bg-[#2d6a4f] mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: "🌾", title: "Farm Direct", desc: "Sourced from certified Kenyan farms" },
            { icon: "⚖️", title: "Accurate Weight", desc: "Every package weighed precisely" },
            { icon: "🚚", title: "Same-Day Delivery", desc: "Nairobi orders before 2 PM" },
            { icon: "💳", title: "M-Pesa Ready", desc: "Secure mobile payment" },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-white font-semibold text-sm">{item.title}</div>
              <div className="text-[#a8d5b5] text-xs mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product, onAdd, justAdded }: { product: Product; onAdd: () => void; justAdded: boolean }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#d0e8c8] hover:border-[#2d6a4f] hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden bg-[#e8f5e2] h-48">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${BADGE_COLORS[product.badge] ?? "bg-gray-100 text-gray-700"}`}>
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-1">
          <span className="text-[10px] font-semibold text-[#2d6a4f] bg-[#e8f5e2] px-2 py-0.5 rounded-full uppercase tracking-wide">
            {product.category}
          </span>
        </div>
        <h3 className="font-['DM_Serif_Display'] text-lg text-[#1a2e1a] mt-1 mb-1 leading-snug">{product.name}</h3>
        <p className="text-[#5a7a5a] text-xs leading-relaxed flex-1 mb-3">{product.description}</p>
        <div className="flex items-end justify-between mt-auto">
          <div>
            <span className="text-2xl font-extrabold text-[#c8832a] font-['Outfit']">KES {product.price}</span>
            <span className="text-[#5a7a5a] text-xs ml-1">/{product.unit}</span>
          </div>
        </div>
        <button
          onClick={onAdd}
          className={`mt-3 w-full py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
            justAdded
              ? "bg-[#2d6a4f] text-white"
              : "bg-[#e8f5e2] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white border border-[#d0e8c8] hover:border-transparent"
          }`}
        >
          {justAdded ? "✓ Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
