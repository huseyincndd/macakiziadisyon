"use client";

import { useState } from "react";
import { Plus, Search, Edit2, Trash2, Package, Tag, MoreVertical } from "lucide-react";
import { mockProducts, mockCategories } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function ProductsView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  // Mobilde açılacak işlem menüsü için state
  const [activeItemMenu, setActiveItemMenu] = useState<string | null>(null);

  const filteredProducts = mockProducts.filter(p => {
    const matchesCategory = activeCategory === "all" || p.categoryId === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 sm:space-y-6 pb-10 overflow-x-hidden">
      
      {/* Üst Kısım: Başlık ve Aksiyonlar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Ürün Yönetimi</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Menüdeki ürünleri ve fiyatları düzenleyin</p>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 bg-white text-slate-700 border border-slate-200 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
            <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Kategori Ekle</span>
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 bg-blue-600 text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-md shadow-blue-600/20">
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">Ürün Ekle</span>
          </button>
        </div>
      </div>

      {/* Arama ve Filtreleme */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl sm:rounded-3xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 flex flex-col md:flex-row gap-3 sm:gap-4">
        
        {/* Arama */}
        <div className="relative md:w-80 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Ürün adı ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 sm:h-12 pl-9 sm:pl-10 pr-4 bg-slate-50 border border-slate-100 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Kategoriler */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0 w-full">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0",
              activeCategory === "all"
                ? "bg-slate-900 text-white shadow-md"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100"
            )}
          >
            Tüm Ürünler
          </button>
          {mockCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0",
                activeCategory === category.id
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100"
              )}
            >
              <span className="text-sm sm:text-base">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Ürünler Listesi (Mobilde Kart, Desktopta Tablo) */}
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 overflow-hidden">
        
        {/* DESKTOP GÖRÜNÜMÜ (Tablo) - lg ve üzeri */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ürün Adı</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Fiyat</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                    <Package className="w-10 h-10 mx-auto mb-3 opacity-50" />
                    <p className="text-sm font-medium">Bu kategoride ürün bulunamadı</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const category = mockCategories.find(c => c.id === product.categoryId);
                  
                  return (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{product.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold">
                          <span>{category?.icon}</span>
                          {category?.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="font-black text-slate-900 text-lg">
                          ₺{product.price.toLocaleString("tr-TR")}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* MOBİL GÖRÜNÜM (Liste/Kart) - lg altı */}
        <div className="lg:hidden divide-y divide-slate-100">
          {filteredProducts.length === 0 ? (
            <div className="p-8 text-center text-slate-400">
              <Package className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm font-medium">Bu kategoride ürün bulunamadı</p>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const category = mockCategories.find(c => c.id === product.categoryId);
              
              return (
                <div key={product.id} className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors">
                  {/* Sol: Ürün Bilgisi */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-sm sm:text-base truncate mb-1">{product.name}</p>
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] sm:text-xs font-bold">
                      <span>{category?.icon}</span>
                      <span className="truncate max-w-[100px]">{category?.name}</span>
                    </div>
                  </div>
                  
                  {/* Sağ: Fiyat ve İşlemler */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="font-black text-slate-900 text-base sm:text-lg">
                      ₺{product.price.toLocaleString("tr-TR")}
                    </div>
                    
                    {/* Mobilde 3 nokta menüsü */}
                    <div className="relative">
                      <button 
                        onClick={() => setActiveItemMenu(activeItemMenu === product.id ? null : product.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 active:bg-slate-200 transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Açılır Menü */}
                      {activeItemMenu === product.id && (
                        <>
                          <div 
                            className="fixed inset-0 z-10" 
                            onClick={() => setActiveItemMenu(null)}
                          ></div>
                          <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-20 animate-in fade-in zoom-in-95">
                            <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-blue-600 hover:bg-blue-50">
                              <Edit2 className="w-4 h-4" /> Düzenle
                            </button>
                            <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50">
                              <Trash2 className="w-4 h-4" /> Sil
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}
