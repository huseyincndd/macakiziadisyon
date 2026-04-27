export type TableStatus = "empty" | "occupied";

export interface Table {
  id: string;
  name: string;
  status: TableStatus;
  totalAmount: number;
  updatedAt?: string;
}

export const mockTables: Table[] = [
  { id: "1", name: "Masa 1", status: "occupied", totalAmount: 450, updatedAt: "10 dk önce" },
  { id: "2", name: "Masa 2", status: "empty", totalAmount: 0 },
  { id: "3", name: "Masa 3", status: "occupied", totalAmount: 1250, updatedAt: "2 dk önce" },
  { id: "4", name: "Masa 4", status: "empty", totalAmount: 0 },
  { id: "5", name: "Masa 5", status: "occupied", totalAmount: 180, updatedAt: "45 dk önce" },
  { id: "6", name: "Masa 6", status: "empty", totalAmount: 0 },
  { id: "7", name: "Bahçe 1", status: "occupied", totalAmount: 890, updatedAt: "5 dk önce" },
  { id: "8", name: "Bahçe 2", status: "occupied", totalAmount: 320, updatedAt: "15 dk önce" },
  { id: "9", name: "Bahçe 3", status: "empty", totalAmount: 0 },
  { id: "10", name: "VIP 1", status: "empty", totalAmount: 0 },
];

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const mockCategories: Category[] = [
  { id: "1", name: "Sıcak İçecekler", icon: "☕" },
  { id: "2", name: "Soğuk İçecekler", icon: "🥤" },
  { id: "3", name: "Nargile", icon: "💨" },
  { id: "4", name: "Tatlılar", icon: "🍰" },
  { id: "5", name: "Atıştırmalıklar", icon: "🍟" },
];

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  price: number;
}

export const mockProducts: Product[] = [
  { id: "1", categoryId: "1", name: "Çay", price: 20 },
  { id: "2", categoryId: "1", name: "Fincan Çay", price: 35 },
  { id: "3", categoryId: "1", name: "Türk Kahvesi", price: 60 },
  { id: "4", categoryId: "1", name: "Filtre Kahve", price: 80 },
  { id: "5", categoryId: "2", name: "Kola", price: 50 },
  { id: "6", categoryId: "2", name: "Ayran", price: 30 },
  { id: "7", categoryId: "2", name: "Su", price: 15 },
  { id: "8", categoryId: "3", name: "Çift Elma Nargile", price: 350 },
  { id: "9", categoryId: "3", name: "Love 66", price: 400 },
  { id: "10", categoryId: "3", name: "Lady Killer", price: 400 },
  { id: "11", categoryId: "4", name: "Sufle", price: 120 },
  { id: "12", categoryId: "4", name: "Cheesecake", price: 140 },
  { id: "13", categoryId: "5", name: "Patates Kızartması", price: 90 },
  { id: "14", categoryId: "5", name: "Karışık Çerez", price: 150 },
];
