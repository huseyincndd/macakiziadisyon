"use client";

import { useState, useEffect } from "react";
import { Search, ChevronRight, ArrowLeft, Receipt, CreditCard, Banknote, CheckCircle2, Trash2, Gift, SplitSquareHorizontal, Undo2, Printer, MessageSquare, Edit3, X } from "lucide-react";
import { mockTables, mockProducts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

// Kasa için sahte sepet oluşturucu
const generateMockReceipt = (totalAmount: number) => {
  const items = [];
  let currentTotal = 0;
  const availableProducts = [...mockProducts].sort(() => 0.5 - Math.random());

  for (const product of availableProducts) {
    if (currentTotal + product.price <= totalAmount) {
      const quantity = Math.floor(Math.random() * 3) + 1; // 1 ile 3 arası adet
      items.push({ 
        ...product, 
        quantity,
        id: Math.random().toString(36).substr(2, 9),
        status: "active",
        note: Math.random() > 0.7 ? "Az şekerli" : null // %30 ihtimalle not ekle
      });
      currentTotal += product.price * quantity;
    }
  }
  
  if (currentTotal < totalAmount && items.length > 0) {
    items[0].price += (totalAmount - currentTotal);
  }

  return items;
};

export default function CashierView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card" | "split" | null>(null);
  
  const [receiptItems, setReceiptItems] = useState<any[]>([]);
  // Yeni Edit Mode state'i
  const [isEditMode, setIsEditMode] = useState(false);

  const occupiedTables = mockTables.filter(t => t.status === "occupied");
  const filteredTables = occupiedTables.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const selectedTable = occupiedTables.find(t => t.id === selectedTableId);

  useEffect(() => {
    if (selectedTable) {
      setReceiptItems(generateMockReceipt(selectedTable.totalAmount));
      setPaymentMethod(null);
      setIsEditMode(false); // Masa değişince edit modunu kapat
    }
  }, [selectedTableId]);

  // Hızlı 1'er 1'er İptal/İkram İşlemi
  const handleQuickAction = (itemId: string, newStatus: "active" | "voided" | "gifted") => {
    setReceiptItems(prev => {
      const itemIndex = prev.findIndex(item => item.id === itemId);
      if (itemIndex === -1) return prev;
      
      const item = prev[itemIndex];
      
      // Eğer geri alınıyorsa (active yapılıyorsa)
      if (newStatus === "active") {
        // Aynı isimde ve fiyatta aktif ürün var mı diye bak (birleştirmek için)
        const activeExistingIndex = prev.findIndex(i => i.name === item.name && i.price === item.price && i.status === "active" && i.note === item.note);
        
        let newItems = [...prev];
        
        if (item.quantity === 1) {
          // Eğer 1 adetse direkt aktif yap
          newItems[itemIndex] = { ...item, status: "active" };
        } else {
          // Birden fazlaysa 1 tanesini aktif yap, kalanı eski statüde bırak
          newItems[itemIndex] = { ...item, quantity: item.quantity - 1 };
          newItems.splice(itemIndex + 1, 0, { 
            ...item, 
            id: Math.random().toString(36).substr(2, 9), 
            quantity: 1, 
            status: "active" 
          });
        }
        
        // Aynı aktif üründen varsa birleştir (opsiyonel, listeyi temiz tutmak için)
        // Şimdilik basit tutuyoruz, ayrı satır olarak eklenmesi de sorun değil
        return newItems;
      }
      
      // İptal veya İkram ediliyorsa
      if (item.quantity === 1) {
        // Sadece 1 tane varsa direkt statüsünü değiştir
        return prev.map(i => i.id === itemId ? { ...i, status: newStatus } : i);
      }
      
      // 1'den fazla varsa, 1 tanesini kopar ve yeni statüyle ekle
      const newItems = [...prev];
      
      // Kalan aktif ürün (1 eksildi)
      newItems[itemIndex] = { ...item, quantity: item.quantity - 1 };
      
      // Yeni iptal/ikram edilen ürün satırı (1 adet)
      // Eğer zaten aynı statüde aynı üründen varsa ona ekleyebiliriz ama ayrı satır daha güvenli
      newItems.splice(itemIndex + 1, 0, { 
        ...item, 
        id: Math.random().toString(36).substr(2, 9), 
        quantity: 1, 
        status: newStatus 
      });
      
      return newItems;
    });
  };

  const activeTotal = receiptItems
    .filter(item => item.status === "active")
    .reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="h-[calc(100vh-4rem)] lg:h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-0 lg:gap-6 relative overflow-hidden">
      
      {/* SOL TARAF: Açık Masalar Listesi */}
      <div className={cn(
        "w-full lg:w-[400px] flex flex-col bg-white lg:rounded-3xl lg:shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] lg:border border-slate-100 h-full transition-transform duration-300 shrink-0",
        selectedTableId ? "-translate-x-full lg:translate-x-0 absolute lg:static" : "translate-x-0"
      )}>
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 shrink-0">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Açık Hesaplar</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text"
              placeholder="Masa ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-10 pr-4 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredTables.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
              <Receipt className="w-8 h-8 text-slate-300" />
              <p className="text-sm font-medium">Açık hesap bulunamadı</p>
            </div>
          ) : (
            filteredTables.map(table => (
              <button
                key={table.id}
                onClick={() => setSelectedTableId(table.id)}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left group active:scale-[0.98]",
                  selectedTableId === table.id
                    ? "bg-emerald-50 border-emerald-200 shadow-sm"
                    : "bg-white border-slate-100 hover:border-emerald-100 hover:bg-slate-50"
                )}
              >
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{table.name}</h3>
                  <p className="text-xs font-medium text-slate-500 mt-1 flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                    Son sipariş: {table.updatedAt}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-black text-emerald-700">
                    ₺{table.totalAmount.toLocaleString("tr-TR")}
                  </span>
                  <ChevronRight className={cn(
                    "w-5 h-5 transition-colors",
                    selectedTableId === table.id ? "text-emerald-600" : "text-slate-300 group-hover:text-emerald-400"
                  )} />
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* SAĞ TARAF: Hesap Detayı (Adisyon Fişi) */}
      <div className={cn(
        "flex-1 flex flex-col bg-slate-50 lg:bg-white lg:rounded-3xl lg:shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] lg:border border-slate-100 h-full transition-transform duration-300 w-full absolute lg:static",
        selectedTableId ? "translate-x-0" : "translate-x-full lg:translate-x-0 opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto"
      )}>
        
        {selectedTable ? (
          <>
            {/* Üst Bar */}
            <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setSelectedTableId(null)}
                  className="lg:hidden h-10 w-10 flex items-center justify-center rounded-xl bg-slate-100 text-slate-600 active:bg-slate-200"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-bold text-slate-900">{selectedTable.name} Hesabı</h2>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Fiş Yazdır Butonu */}
                <button 
                  onClick={handlePrint}
                  className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-bold transition-colors shadow-sm active:scale-95"
                >
                  <Printer className="w-4 h-4" />
                  <span>Yazdır</span>
                </button>
                
                {/* Masa Taşıma Butonu */}
                <button className="hidden lg:flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-colors shadow-md shadow-slate-900/20 active:scale-95">
                  <SplitSquareHorizontal className="w-4 h-4" />
                  <span>Masayı Taşı</span>
                </button>
              </div>
            </div>

            {/* Fiş Görünümü */}
            <div className="flex-1 overflow-y-auto p-4 lg:p-8 flex justify-center items-start">
              <div className={cn(
                "w-full max-w-md bg-white rounded-2xl shadow-sm border overflow-hidden relative pb-4 print:shadow-none print:border-none print:max-w-full transition-colors",
                isEditMode ? "border-amber-400 shadow-[0_0_0_2px_rgba(251,191,36,0.3)]" : "border-slate-200"
              )}>
                <div className="absolute top-0 left-0 right-0 h-2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxwb2x5Z29uIHBvaW50cz0iMCwwIDQsOCA4LDAiIGZpbGw9IiNmMThmMWYiLz48L3N2Zz4=')] opacity-50 print:hidden"></div>
                
                <div className="p-6 pt-8 text-center border-b border-dashed border-slate-300 relative">
                  {/* Düzenle Modu Butonu */}
                  <button
                    onClick={() => setIsEditMode(!isEditMode)}
                    className={cn(
                      "absolute top-6 right-6 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95 print:hidden",
                      isEditMode 
                        ? "bg-amber-100 text-amber-700 hover:bg-amber-200" 
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    )}
                  >
                    {isEditMode ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Bitti
                      </>
                    ) : (
                      <>
                        <Edit3 className="w-3.5 h-3.5" />
                        Düzenle
                      </>
                    )}
                  </button>

                  <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center mx-auto mb-3 print:hidden">
                    <Receipt className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedTable.name}</h3>
                  <p className="text-sm text-slate-500 mt-1">Tarih: {new Date().toLocaleDateString('tr-TR')} - Saat: {new Date().toLocaleTimeString('tr-TR', {hour: '2-digit', minute:'2-digit'})}</p>
                </div>

                <div className="p-4 space-y-2">
                  {receiptItems.map((item) => (
                    <div 
                      key={item.id} 
                      className={cn(
                        "relative flex items-center justify-between text-sm p-3 rounded-xl transition-all",
                        item.status === "voided" ? "bg-red-50/50 opacity-60 border border-red-100" : 
                        item.status === "gifted" ? "bg-purple-50/50 border border-purple-100" : 
                        "bg-slate-50/50 border border-transparent"
                      )}
                    >
                      {/* Ürün Bilgisi */}
                      <div className="flex-1 pr-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={cn(
                            "font-semibold text-base",
                            item.status === "voided" ? "text-red-700 line-through" : 
                            item.status === "gifted" ? "text-purple-700" : "text-slate-800"
                          )}>
                            {item.name}
                          </span>
                          <span className="text-slate-500 font-medium">x{item.quantity}</span>
                          
                          {/* Durum Etiketleri */}
                          {item.status === "voided" && (
                            <span className="text-[10px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded uppercase">İptal</span>
                          )}
                          {item.status === "gifted" && (
                            <span className="text-[10px] font-bold bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded uppercase">İkram</span>
                          )}
                        </div>
                        
                        {/* Ürün Notu (Eğer varsa) */}
                        {item.note && (
                          <div className="flex items-center gap-1 mt-1 text-xs font-medium text-amber-600 bg-amber-50 w-fit px-2 py-0.5 rounded">
                            <MessageSquare className="w-3 h-3" />
                            {item.note}
                          </div>
                        )}
                      </div>
                      
                      {/* Fiyat veya İşlem Butonları */}
                      <div className="flex items-center gap-3 shrink-0">
                        {!isEditMode ? (
                          <span className={cn(
                            "font-bold text-base",
                            item.status === "voided" ? "text-red-700 line-through" : 
                            item.status === "gifted" ? "text-purple-700 line-through" : "text-slate-900"
                          )}>
                            ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                          </span>
                        ) : (
                          <div className="flex items-center gap-1.5 animate-in fade-in slide-in-from-right-2">
                            {item.status === "active" ? (
                              <>
                                <button 
                                  onClick={() => handleQuickAction(item.id, "voided")}
                                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-100 text-red-600 hover:bg-red-200 active:scale-95 transition-all shadow-sm"
                                  title="1 Adet İptal Et"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                                <button 
                                  onClick={() => handleQuickAction(item.id, "gifted")}
                                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-200 active:scale-95 transition-all shadow-sm"
                                  title="1 Adet İkram Yap"
                                >
                                  <Gift className="w-5 h-5" />
                                </button>
                              </>
                            ) : (
                              <button 
                                onClick={() => handleQuickAction(item.id, "active")}
                                className="h-10 px-3 flex items-center gap-1.5 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 active:scale-95 transition-all font-bold text-xs shadow-sm"
                              >
                                <Undo2 className="w-4 h-4" />
                                Geri Al
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed border-slate-300 pt-4 mx-6 mt-2">
                  <div className="flex justify-between items-center text-lg font-black text-slate-900">
                    <span>Ödenecek Tutar</span>
                    <span className="text-2xl">₺{activeTotal.toLocaleString("tr-TR")}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Alt Kısım: Ödeme ve Kapatma */}
            <div className="p-4 lg:p-6 bg-white border-t border-slate-200 shrink-0 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] print:hidden">
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
                <button 
                  onClick={() => setPaymentMethod("cash")}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 sm:p-3 rounded-xl border-2 transition-all active:scale-95",
                    paymentMethod === "cash" 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                      : "border-slate-100 bg-white text-slate-500 hover:border-emerald-200"
                  )}
                >
                  <Banknote className="w-5 h-5 sm:w-6 sm:h-6 mb-1" />
                  <span className="font-bold text-xs sm:text-sm">Nakit</span>
                </button>
                
                <button 
                  onClick={() => setPaymentMethod("card")}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 sm:p-3 rounded-xl border-2 transition-all active:scale-95",
                    paymentMethod === "card" 
                      ? "border-blue-500 bg-blue-50 text-blue-700" 
                      : "border-slate-100 bg-white text-slate-500 hover:border-blue-200"
                  )}
                >
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 mb-1" />
                  <span className="font-bold text-xs sm:text-sm">Kredi Kartı</span>
                </button>

                <button 
                  onClick={() => setPaymentMethod("split")}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 sm:p-3 rounded-xl border-2 transition-all active:scale-95",
                    paymentMethod === "split" 
                      ? "border-orange-500 bg-orange-50 text-orange-700" 
                      : "border-slate-100 bg-white text-slate-500 hover:border-orange-200"
                  )}
                >
                  <SplitSquareHorizontal className="w-5 h-5 sm:w-6 sm:h-6 mb-1" />
                  <span className="font-bold text-xs sm:text-sm text-center">Parçalı Öde</span>
                </button>
              </div>

              <button 
                disabled={!paymentMethod || activeTotal === 0 || isEditMode}
                className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-slate-900 text-white font-bold text-lg transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 hover:bg-slate-800 shadow-lg shadow-slate-900/20"
              >
                <CheckCircle2 className="w-6 h-6" />
                {isEditMode 
                  ? "Önce Düzenlemeyi Bitirin"
                  : activeTotal === 0 
                    ? "Hesap Kapatıldı" 
                    : paymentMethod === "split" 
                      ? "Parçalı Ödeme Al" 
                      : paymentMethod 
                        ? "Ödeme Al ve Kapat" 
                        : "Ödeme Yöntemi Seçin"}
              </button>
            </div>
          </>
        ) : (
          <div className="hidden lg:flex h-full flex-col items-center justify-center text-slate-400 space-y-4">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
              <Receipt className="w-10 h-10 text-slate-300" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-700 mb-1">Hesap Detayı</h3>
              <p className="text-sm font-medium">Görüntülemek için soldan bir masa seçin</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
