"use client";

import { useState } from "react";
import { TrendingUp, Receipt, Coffee, Calendar, Download, ChevronDown, CreditCard, Banknote, Users, Activity, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Saatlik ciro: kafe tipik gün (10:00–24:00) — mock, backend’de aynı shape kullanılabilir
const mockHourlyRevenue: { hour: string; amount: number; orders: number }[] = [
  { hour: "10:00", amount: 420, orders: 3 },
  { hour: "11:00", amount: 780, orders: 5 },
  { hour: "12:00", amount: 1950, orders: 12 },
  { hour: "13:00", amount: 1680, orders: 10 },
  { hour: "14:00", amount: 1420, orders: 8 },
  { hour: "15:00", amount: 980, orders: 6 },
  { hour: "16:00", amount: 1100, orders: 7 },
  { hour: "17:00", amount: 1650, orders: 9 },
  { hour: "18:00", amount: 2400, orders: 14 },
  { hour: "19:00", amount: 3100, orders: 18 },
  { hour: "20:00", amount: 4850, orders: 26 },
  { hour: "21:00", amount: 4620, orders: 24 },
  { hour: "22:00", amount: 3380, orders: 17 },
  { hour: "23:00", amount: 2150, orders: 11 },
  { hour: "00:00", amount: 980, orders: 5 },
];

// Daha detaylı sahte gün sonu verileri
const mockDailyStats = {
  totalRevenue: 24580,
  previousRevenue: 21200, // Dünkü ciro (karşılaştırma için)
  totalOrders: 142,
  averageOrderValue: 173.1,
  
  // Ödeme Yöntemleri
  payments: {
    creditCard: { amount: 15800, percentage: 64 },
    cash: { amount: 8780, percentage: 36 },
  },

  // İptal ve İkramlar (Kayıp/Kaçak Takibi)
  voidsAndGifts: {
    totalVoidedAmount: 450,
    voidCount: 8,
    totalGiftedAmount: 850,
    giftCount: 12,
  },

  // Garson Performansı
  waiters: [
    { id: "w1", name: "Ahmet Y.", orderCount: 45, revenue: 8200, rating: 4.8 },
    { id: "w2", name: "Mehmet K.", orderCount: 38, revenue: 6500, rating: 4.5 },
    { id: "w3", name: "Ayşe S.", orderCount: 32, revenue: 5400, rating: 4.9 },
    { id: "w4", name: "Can B.", orderCount: 27, revenue: 4480, rating: 4.2 },
  ],

  topProducts: [
    { id: "1", name: "Çay", quantity: 245, revenue: 4900, trend: "up" },
    { id: "8", name: "Çift Elma Nargile", quantity: 18, revenue: 6300, trend: "up" },
    { id: "3", name: "Türk Kahvesi", quantity: 85, revenue: 5100, trend: "down" },
    { id: "11", name: "Sufle", quantity: 32, revenue: 3840, trend: "up" },
    { id: "9", name: "Love 66", quantity: 14, revenue: 5600, trend: "up" },
  ],

  hourlyRevenue: mockHourlyRevenue,
};

export default function SummaryView() {
  const [dateRange, setDateRange] = useState("Bugün");

  // Büyüme oranını hesapla
  const growthRate = ((mockDailyStats.totalRevenue - mockDailyStats.previousRevenue) / mockDailyStats.previousRevenue) * 100;
  const isGrowthPositive = growthRate > 0;

  const hourly = mockDailyStats.hourlyRevenue;
  const maxHourly = Math.max(...hourly.map((d) => d.amount), 1);
  const peakHour = hourly.reduce((a, b) => (a.amount >= b.amount ? a : b));

  return (
    <div className="space-y-6 pb-10 overflow-x-hidden">
      
      {/* Üst Kısım: Başlık ve Filtreler */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gün Sonu Özeti</h1>
          <p className="text-sm text-slate-500 mt-1">İşletmenizin genel durumunu ve satışları inceleyin</p>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-between gap-2 bg-white text-slate-700 border border-slate-200 px-3 sm:px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm min-w-[120px] sm:min-w-[140px] active:scale-95">
            <div className="flex items-center gap-2 truncate">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate">{dateRange}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
          
          <button className="flex items-center justify-center gap-2 bg-slate-900 text-white px-3 sm:px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-md shadow-slate-900/20 shrink-0">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Rapor İndir</span>
          </button>
        </div>
      </div>

      {/* Ana İstatistikler (KPI Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Toplam Ciro */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 relative overflow-hidden sm:col-span-2">
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-emerald-50 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex justify-between items-start h-full">
            <div className="flex flex-col h-full justify-between">
              <div>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Net Ciro</p>
                <div className="flex items-end gap-3">
                  <p className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight truncate max-w-[200px] sm:max-w-none">₺{mockDailyStats.totalRevenue.toLocaleString("tr-TR")}</p>
                </div>
              </div>
              <div className={cn(
                "flex items-center gap-1.5 mt-4 w-fit px-3 py-1.5 rounded-lg text-sm font-bold",
                isGrowthPositive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
              )}>
                {isGrowthPositive ? <ArrowUpRight className="w-4 h-4 shrink-0" /> : <ArrowDownRight className="w-4 h-4 shrink-0" />}
                <span className="truncate">Düne göre {isGrowthPositive ? '+' : ''}{growthRate.toFixed(1)}%</span>
              </div>
            </div>
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner shrink-0">
              <BanknoteIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
          </div>
        </div>

        {/* Toplam Sipariş */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full blur-2xl"></div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Adisyonlar</p>
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                <Receipt className="w-5 h-5" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 truncate">{mockDailyStats.totalOrders}</p>
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-1 truncate">Kapatılan hesap sayısı</p>
            </div>
          </div>
        </div>

        {/* Sepet Ortalaması */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-50 rounded-full blur-2xl"></div>
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <p className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Ortalama</p>
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                <Coffee className="w-5 h-5" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-900 truncate">₺{mockDailyStats.averageOrderValue.toLocaleString("tr-TR")}</p>
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-1 truncate">Masa başı harcama</p>
            </div>
          </div>
        </div>

      </div>

      {/* Orta Kısım: Grafikler ve Kırılımlar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        
        {/* Saatlik Ciro Grafiği */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 lg:col-span-2 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-4 sm:mb-8">
            <div className="min-w-0 pr-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">Saatlik Yoğunluk</h3>
              <p className="text-xs sm:text-sm text-slate-500 truncate">Mock veri: ciro (₺) ve adisyon sayısı</p>
            </div>
            <span className="text-[9px] sm:text-xs font-bold text-blue-700 bg-blue-50 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-blue-100 shrink-0 text-right leading-tight">
              Zirve: {peakHour.hour}
              <span className="block sm:inline sm:ml-1 text-blue-600/80">
                ₺{peakHour.amount.toLocaleString("tr-TR")} · {peakHour.orders} ad.
              </span>
            </span>
          </div>
          
          {/* Mobilde 15 sütun sığmaz: yatay kaydır, masaüstünde ortalanır */}
          <div className="w-full overflow-x-auto overflow-y-visible pb-2 -mx-1 px-1 sm:mx-0 sm:px-0 [scrollbar-gutter:stable]">
            <div className="flex items-end justify-start sm:justify-between gap-1.5 sm:gap-2 h-44 sm:h-56 min-w-[min(100%,_46rem)] sm:min-w-0 w-max sm:w-full">
              {hourly.map((data, idx) => {
                const heightPercent = (data.amount / maxHourly) * 100;
                const isPeak = data.amount === peakHour.amount && data.hour === peakHour.hour;
              
                return (
                  <div
                    key={`${data.hour}-${idx}`}
                    className="flex flex-col items-center gap-1 sm:gap-2 w-10 sm:flex-1 sm:min-w-0 shrink-0 sm:shrink group relative"
                  >
                    <div className="flex flex-col items-center w-full min-h-[2.5rem] justify-end">
                      <span className="text-[8px] sm:text-[10px] font-black text-slate-800 tabular-nums leading-none text-center max-w-full truncate px-0.5" title={String(data.amount)}>
                        {data.amount < 1000
                          ? `₺${data.amount}`
                          : `₺${(data.amount / 1000).toFixed(1)}k`}
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-medium text-slate-400 tabular-nums">
                        {data.orders} ad.
                      </span>
                    </div>

                    <div className="w-full max-w-[48px] mx-auto h-32 sm:h-40 bg-slate-50 rounded-t-lg sm:rounded-t-xl relative flex items-end justify-center border border-slate-100 border-b-0 min-h-[4rem] sm:min-h-[5rem]">
                      <div
                        className={cn(
                          "w-full rounded-t-md sm:rounded-t-xl transition-all duration-700 ease-out min-h-[4px]",
                          isPeak
                            ? "bg-blue-600 ring-1 ring-blue-200"
                            : "bg-blue-200/90 sm:bg-blue-200 group-hover:bg-blue-400"
                        )}
                        style={{ height: `${Math.max(heightPercent, 2)}%` }}
                        title={`₺${data.amount.toLocaleString("tr-TR")} — ${data.orders} adisyon`}
                      >
                        {isPeak && (
                          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20 rounded-t-md sm:rounded-t-xl" />
                        )}
                      </div>
                    </div>

                    <span
                      className={cn(
                        "text-[8px] sm:text-[10px] font-bold tabular-nums w-full text-center",
                        isPeak ? "text-blue-600" : "text-slate-500"
                      )}
                    >
                      {data.hour}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-2 text-[10px] sm:text-xs text-slate-400 sm:hidden text-center">
            Sağa kaydırarak tüm saatleri görebilirsiniz.
          </p>
        </div>

        {/* Ödeme Yöntemleri & İptal/İkram */}
        <div className="flex flex-col gap-4 md:gap-6 min-w-0">
          {/* Ödeme Yöntemleri */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 flex-1">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-5">Tahsilat Dağılımı</h3>
            
            <div className="space-y-5">
              {/* Kredi Kartı */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-700 text-sm truncate">Kredi Kartı</span>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <span className="font-black text-slate-900">₺{mockDailyStats.payments.creditCard.amount.toLocaleString("tr-TR")}</span>
                    <span className="text-xs font-bold text-slate-400 ml-1 sm:ml-2">%{mockDailyStats.payments.creditCard.percentage}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${mockDailyStats.payments.creditCard.percentage}%` }}></div>
                </div>
              </div>

              {/* Nakit */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Banknote className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-slate-700 text-sm truncate">Nakit</span>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <span className="font-black text-slate-900">₺{mockDailyStats.payments.cash.amount.toLocaleString("tr-TR")}</span>
                    <span className="text-xs font-bold text-slate-400 ml-1 sm:ml-2">%{mockDailyStats.payments.cash.percentage}</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${mockDailyStats.payments.cash.percentage}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* İptal ve İkramlar (Kayıp/Kaçak) */}
          <div className="bg-slate-900 rounded-3xl p-5 sm:p-6 shadow-lg border border-slate-800 text-white">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-amber-400 shrink-0" />
              <h3 className="text-base sm:text-lg font-bold truncate">İptal & İkram Özeti</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/5 min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-slate-400 mb-1 truncate">İptal ({mockDailyStats.voidsAndGifts.voidCount})</p>
                <p className="text-lg sm:text-xl font-black text-red-400 truncate">₺{mockDailyStats.voidsAndGifts.totalVoidedAmount}</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/5 min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-slate-400 mb-1 truncate">İkram ({mockDailyStats.voidsAndGifts.giftCount})</p>
                <p className="text-lg sm:text-xl font-black text-purple-400 truncate">₺{mockDailyStats.voidsAndGifts.totalGiftedAmount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alt Kısım: Çok Satanlar ve Garson Performansı */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        
        {/* Çok Satanlar Tablosu */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">En Çok Satan Ürünler</h3>
            <button className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 shrink-0 ml-2">Tümünü Gör</button>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {mockDailyStats.topProducts.map((product, idx) => (
              <div key={product.id} className="flex items-center gap-2 sm:gap-4 p-2 sm:p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                <div className={cn(
                  "w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-xs sm:text-sm font-black shrink-0 shadow-sm",
                  idx === 0 ? "bg-amber-100 text-amber-700" : 
                  idx === 1 ? "bg-slate-200 text-slate-700" : 
                  idx === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-slate-500 border border-slate-200"
                )}>
                  #{idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 text-sm sm:text-base truncate">{product.name}</p>
                  <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 truncate">{product.quantity} adet satıldı</p>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <div className="font-black text-slate-900 text-sm sm:text-base">
                    ₺{product.revenue.toLocaleString("tr-TR")}
                  </div>
                  <div className={cn(
                    "flex items-center justify-end gap-1 text-[10px] sm:text-xs font-bold mt-0.5",
                    product.trend === "up" ? "text-emerald-600" : "text-red-500"
                  )}>
                    {product.trend === "up" ? <TrendingUp className="w-3 h-3 shrink-0" /> : <ArrowDownRight className="w-3 h-3 shrink-0" />}
                    <span className="hidden sm:inline">{product.trend === "up" ? "+%5" : "-%2"}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Garson Performansı */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 min-w-0">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 shrink-0" />
              <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">Personel Performansı</h3>
            </div>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            {mockDailyStats.waiters.map((waiter, idx) => (
              <div key={waiter.id} className="flex items-center gap-2 sm:gap-4 p-2 sm:p-3 rounded-2xl bg-slate-50/50 border border-slate-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-black text-base sm:text-lg border-2 border-white shadow-sm shrink-0">
                  {waiter.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 text-sm sm:text-base truncate">{waiter.name}</p>
                  <div className="flex items-center gap-2 sm:gap-3 mt-1">
                    <span className="text-[10px] sm:text-xs font-medium text-slate-500 flex items-center gap-1 truncate">
                      <Receipt className="w-3 h-3 shrink-0" /> {waiter.orderCount} <span className="hidden sm:inline">Adisyon</span>
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold text-amber-500 flex items-center gap-1 shrink-0">
                      ★ {waiter.rating}
                    </span>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-2">
                  <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase mb-0.5">Ciro</p>
                  <p className="font-black text-blue-700 text-sm sm:text-lg">₺{waiter.revenue.toLocaleString("tr-TR")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function BanknoteIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  )
}
