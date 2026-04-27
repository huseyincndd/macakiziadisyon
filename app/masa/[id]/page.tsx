"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Minus, Search, CheckCircle2, ShoppingBag } from "lucide-react";
import { mockTables, mockCategories, mockProducts, Product } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";

interface CartItem extends Product {
  quantity: number;
}

export default function TableDetail() {
  const params = useParams();
  const tableId = params.id as string;
  const table = mockTables.find(t => t.id === tableId) || mockTables[0];
  
  const [activeCategory, setActiveCategory] = useState(mockCategories[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  // Mobil için sepetin açık/kapalı durumu
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = mockProducts.filter(p => {
    const matchesCategory = p.categoryId === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return searchQuery ? matchesSearch : matchesCategory;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => 
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prev.filter(item => item.id !== productId);
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="h-[calc(100vh-4rem)] lg:h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-0 lg:gap-6 pb-20 lg:pb-0 relative">
      
      {/* SOL TARAF: Menü ve Ürünler */}
      <div className="flex-1 flex flex-col bg-white lg:rounded-3xl lg:shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] lg:border border-slate-100 overflow-hidden h-full">
        
        {/* Üst Bar */}
        <div className="p-3 lg:p-4 border-b border-slate-100 flex items-center gap-3">
          <Link 
            href="/"
            className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text"
              placeholder="Ürün ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        {/* Kategoriler (Yatay Scroll) */}
        {!searchQuery && (
          <div className="px-3 lg:px-4 py-3 border-b border-slate-100 overflow-x-auto no-scrollbar flex gap-2 shrink-0">
            {mockCategories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all active:scale-95",
                  activeCategory === category.id
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                )}
              >
                <span className="text-base">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        )}

        {/* Ürünler Grid */}
        <div className="flex-1 p-3 lg:p-4 overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredProducts.map(product => {
              const cartItem = cart.find(item => item.id === product.id);
              
              return (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className={cn(
                    "group relative flex flex-col items-start p-3 lg:p-4 rounded-2xl border transition-all text-left active:scale-95 h-28 lg:h-32",
                    cartItem 
                      ? "border-blue-500 bg-blue-50/30 shadow-[0_0_0_1px_rgba(59,130,246,1)]" 
                      : "border-slate-100 bg-white hover:border-blue-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                  )}
                >
                  <span className="font-semibold text-slate-700 text-sm lg:text-base line-clamp-2 mb-auto leading-tight">
                    {product.name}
                  </span>
                  
                  <div className="w-full flex items-end justify-between mt-2">
                    <span className="text-base lg:text-lg font-black text-slate-900">
                      ₺{product.price}
                    </span>
                    
                    <div className={cn(
                      "h-7 w-7 lg:h-8 lg:w-8 rounded-full flex items-center justify-center transition-colors",
                      cartItem ? "bg-blue-500 text-white shadow-sm" : "bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600"
                    )}>
                      {cartItem ? <span className="font-bold text-sm">{cartItem.quantity}</span> : <Plus className="w-4 h-4 lg:w-5 lg:h-5" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBİL SEPET BUTONU (Sadece Mobilde Görünür) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-40">
        <button
          onClick={() => setIsCartOpen(true)}
          className="w-full h-14 flex items-center justify-between px-6 rounded-2xl bg-slate-900 text-white font-bold text-lg transition-all active:scale-[0.98] shadow-lg shadow-slate-900/20"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-blue-500 text-white text-xs rounded-full border-2 border-slate-900">
                  {cartItemCount}
                </span>
              )}
            </div>
            <span>Adisyonu Gör</span>
          </div>
          <span>₺{cartTotal.toLocaleString("tr-TR")}</span>
        </button>
      </div>

      {/* SAĞ TARAF / MOBİL MODAL: Adisyon (Sepet) */}
      <div className={cn(
        "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:static lg:bg-transparent lg:backdrop-blur-none transition-opacity duration-300",
        isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto"
      )}>
        <div className={cn(
          "absolute bottom-0 left-0 right-0 h-[85vh] lg:h-full lg:static w-full lg:w-[380px] flex flex-col bg-white rounded-t-[2rem] lg:rounded-3xl lg:shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] lg:border border-slate-100 overflow-hidden transition-transform duration-300",
          isCartOpen ? "translate-y-0" : "translate-y-full lg:translate-y-0"
        )}>
          
          {/* Adisyon Başlık */}
          <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-xl font-bold text-slate-900">{table.name}</h2>
                <span className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider",
                  table.status === "occupied" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                )}>
                  {table.status === "occupied" ? "Dolu" : "Yeni"}
                </span>
              </div>
              <p className="text-sm text-slate-500">Adisyon Özeti</p>
            </div>
            
            {/* Mobilde Kapatma Butonu */}
            <button 
              onClick={() => setIsCartOpen(false)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 active:bg-slate-200"
            >
              <Minus className="w-5 h-5" />
            </button>
          </div>

          {/* Sepet Kalemleri */}
          <div className="flex-1 overflow-y-auto p-5 space-y-1">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-slate-300" />
                </div>
                <p className="text-sm font-medium">Henüz ürün eklenmedi</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex items-center justify-between gap-3 py-3 border-b border-slate-50 last:border-0">
                  {/* Sol: İsim ve Fiyat */}
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 text-sm">{item.name}</p>
                    <p className="text-slate-500 text-xs font-medium mt-0.5">₺{item.price} x {item.quantity}</p>
                  </div>

                  {/* Orta: Toplam */}
                  <div className="font-bold text-slate-900 text-sm w-16 text-right">
                    ₺{item.price * item.quantity}
                  </div>

                  {/* Sağ: Artır/Azalt Butonları */}
                  <div className="flex items-center bg-slate-50 rounded-xl p-1 border border-slate-100">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-red-500 active:scale-95 transition-all"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-700">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm hover:text-blue-500 active:scale-95 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Alt Kısım: Toplam ve Onay */}
          <div className="p-5 border-t border-slate-100 bg-slate-50/50 shrink-0">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 font-medium">Toplam Tutar</span>
              <span className="text-3xl font-black text-slate-900">
                ₺{cartTotal.toLocaleString("tr-TR")}
              </span>
            </div>
            
            <button 
              disabled={cart.length === 0}
              className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-blue-600 text-white font-bold text-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 hover:bg-blue-700 shadow-lg shadow-blue-600/20"
            >
              <CheckCircle2 className="w-6 h-6" />
              Siparişi Onayla
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
