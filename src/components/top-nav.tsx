"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Receipt, Settings, Coffee, Package, BarChart3, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Masalar", href: "/", icon: LayoutDashboard },
  { name: "Kasa", href: "/kasa", icon: Receipt },
  { name: "Ürünler", href: "/urunler", icon: Package },
  { name: "Özet", href: "/ozet", icon: BarChart3 },
  { name: "Ayarlar", href: "/ayarlar", icon: Settings },
];

export function TopNav() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          
          {/* Logo */}
          <div className="flex items-center gap-2 font-black text-xl text-slate-900 tracking-tight">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
              <Coffee className="h-5 w-5" />
            </div>
            <span>Adisyon</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 flex-1 justify-center">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap active:scale-95",
                    isActive
                      ? "bg-slate-900 text-white shadow-md"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <item.icon className={cn("h-4 w-4", isActive ? "text-blue-400" : "")} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User Profile (Desktop) & Hamburger (Mobile) */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex h-9 w-9 rounded-xl bg-slate-100 border border-slate-200 items-center justify-center text-sm font-bold text-slate-600 shadow-sm cursor-pointer hover:bg-slate-200 transition-colors">
              G1
            </div>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 active:scale-95 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu (Fullscreen Overlay) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden pt-16 animate-in slide-in-from-top-2 duration-200">
          <div className="p-4 flex flex-col gap-2">
            {/* User Profile Mobile */}
            <div className="flex items-center gap-3 p-4 mb-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="h-12 w-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-lg font-black border-2 border-white shadow-sm">
                G1
              </div>
              <div>
                <p className="font-bold text-slate-900">Garson 1</p>
                <p className="text-xs font-medium text-slate-500">Aktif Vardiya</p>
              </div>
            </div>

            {/* Menu Items */}
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-2xl font-bold text-lg transition-all active:scale-[0.98]",
                    isActive
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100"
                  )}
                >
                  <item.icon className={cn("h-6 w-6", isActive ? "text-blue-400" : "text-slate-400")} />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
