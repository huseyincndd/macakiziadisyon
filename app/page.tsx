"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, Users, Receipt, Plus, Eye, X, Coffee } from "lucide-react";
import { mockTables, mockProducts, Table } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Hızlı özet için sahte ürün listesi üreten fonksiyon
const generateMockSummaryItems = (totalAmount: number) => {
  const items = [];
  let currentTotal = 0;
  const availableProducts = [...mockProducts].sort(() => 0.5 - Math.random());

  for (const product of availableProducts) {
    if (currentTotal + product.price <= totalAmount) {
      const quantity = Math.floor(Math.random() * 2) + 1;
      // 1 ile 45 dk arası rastgele bir süre
      const minsAgo = Math.floor(Math.random() * 45) + 1; 
      items.push({ ...product, quantity, minsAgo });
      currentTotal += product.price * quantity;
    }
  }
  
  if (currentTotal < totalAmount && items.length > 0) {
    items[0].price += (totalAmount - currentTotal);
  }

  return items.sort((a, b) => a.minsAgo - b.minsAgo); // En yeniler üstte
};

export default function Home() {
  const [tables, setTables] = useState(mockTables);
  const [quickViewTable, setQuickViewTable] = useState<Table | null>(null);
  const [summaryItems, setSummaryItems] = useState<any[]>([]);

  const occupiedCount = tables.filter((t) => t.status === "occupied").length;
  const emptyCount = tables.length - occupiedCount;
  const totalRevenue = tables.reduce((sum, t) => sum + t.totalAmount, 0);

  const handleQuickView = (e: React.MouseEvent, table: Table) => {
    e.preventDefault(); // Link'e gitmesini engelle
    e.stopPropagation();
    setSummaryItems(generateMockSummaryItems(table.totalAmount));
    setQuickViewTable(table);
  };

  const handleAddTable = () => {
    const newId = (tables.length + 1).toString();
    const newTable: Table = {
      id: newId,
      name: `Masa ${newId}`,
      status: "empty",
      totalAmount: 0
    };
    setTables([...tables, newTable]);
  };

  return (
    <div className="space-y-8 pb-10 relative">
      {/* Üst İstatistik Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Dolu Masalar</p>
            <p className="text-3xl font-bold text-slate-900">{occupiedCount}</p>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Users className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Boş Masalar</p>
            <p className="text-3xl font-bold text-slate-900">{emptyCount}</p>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <div className="w-7 h-7 border-2 border-current rounded-full border-dashed" />
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 shadow-lg flex items-center justify-between text-white relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">Açık Tutar</p>
            <p className="text-3xl font-bold">₺{totalRevenue.toLocaleString("tr-TR")}</p>
          </div>
          <div className="relative z-10 h-14 w-14 rounded-2xl bg-slate-800 flex items-center justify-center text-emerald-400 border border-slate-700">
            <Receipt className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Masalar Alanı */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Tüm Masalar</h2>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex gap-2 mr-2">
              <span className="flex items-center text-xs font-medium text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span> Dolu
              </span>
              <span className="flex items-center text-xs font-medium text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-slate-200 mr-2"></span> Boş
              </span>
            </div>
            <button 
              onClick={handleAddTable}
              className="flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-md shadow-slate-900/20"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Masa Ekle</span>
              <span className="sm:hidden">Ekle</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
          {tables.map((table) => {
            const isOccupied = table.status === "occupied";
            
            return (
              <Link
                key={table.id}
                href={`/masa/${table.id}`}
                className={cn(
                  "group relative flex flex-col h-40 rounded-[2rem] p-5 transition-all duration-300 active:scale-95",
                  isOccupied
                    ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1"
                    : "bg-slate-50 border-2 border-dashed border-slate-200 hover:border-slate-300 hover:bg-slate-100/50"
                )}
              >
                {/* Masa Adı ve Durum Noktası */}
                <div className="flex justify-between items-start w-full">
                  <span className={cn(
                    "font-bold text-lg tracking-tight",
                    isOccupied ? "text-slate-900" : "text-slate-500"
                  )}>
                    {table.name}
                  </span>
                  
                  {isOccupied && (
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                  )}
                </div>

                {/* Masa İçeriği (Alt Kısım) */}
                <div className="mt-auto relative w-full">
                  {isOccupied ? (
                    <div className="space-y-1.5">
                      <div className="text-2xl font-black text-slate-900 tracking-tight">
                        ₺{table.totalAmount.toLocaleString("tr-TR")}
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center text-xs font-medium text-slate-500 bg-slate-50 w-fit px-2 py-1 rounded-md">
                          <Clock className="w-3 h-3 mr-1.5 text-blue-500" />
                          {table.updatedAt}
                        </div>
                        
                        {/* Hızlı Özet Butonu (Sadece Dolu Masalarda) */}
                        <button 
                          onClick={(e) => handleQuickView(e, table)}
                          className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 hover:scale-110 transition-all shadow-sm"
                          title="Hızlı Özet"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-white border border-slate-100 text-slate-400 group-hover:text-slate-600 transition-colors shadow-sm">
                      <Plus className="w-6 h-6" />
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* HIZLI ÖZET MODALI (Quick View) */}
      {quickViewTable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div 
            className="absolute inset-0" 
            onClick={() => setQuickViewTable(null)}
          ></div>
          
          <div className="relative w-full max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Başlık */}
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{quickViewTable.name} Özeti</h3>
                <p className="text-sm font-medium text-slate-500 mt-0.5">
                  Toplam: <span className="text-slate-900 font-bold">₺{quickViewTable.totalAmount.toLocaleString("tr-TR")}</span>
                </p>
              </div>
              <button 
                onClick={() => setQuickViewTable(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal İçerik (Ürünler) */}
            <div className="p-5 max-h-[60vh] overflow-y-auto space-y-3">
              {summaryItems.length === 0 ? (
                <div className="py-8 text-center text-slate-400">
                  <Coffee className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Adisyon boş görünüyor</p>
                </div>
              ) : (
                summaryItems.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-bold text-slate-700 shadow-sm">
                        x{item.quantity}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-blue-500" />
                          {item.minsAgo} dk önce eklendi
                        </p>
                      </div>
                    </div>
                    <div className="font-bold text-slate-900">
                      ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Modal Alt (Aksiyon) */}
            <div className="p-5 border-t border-slate-100 bg-white">
              <Link 
                href={`/masa/${quickViewTable.id}`}
                className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-blue-600 text-white font-bold text-lg transition-all active:scale-[0.98] hover:bg-blue-700 shadow-lg shadow-blue-600/20"
              >
                <Plus className="w-5 h-5" />
                Yeni Sipariş Ekle
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
