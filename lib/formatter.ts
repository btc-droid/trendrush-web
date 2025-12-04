// Format harga ke Rupiah
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
};

// Format angka ke format ribuan
export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat("id-ID").format(value);
};

// Format tanggal seperti: 12 Jan 2025
export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

// Format singkat waktu => "3 jam lalu", "2 hari lalu"
export const timeAgo = (date: string | Date): string => {
  const now = new Date();
  const target = new Date(date);
  const diff = (now.getTime() - target.getTime()) / 1000;

  if (diff < 60) return `${Math.floor(diff)} detik lalu`;
  if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  return `${Math.floor(diff / 86400)} hari lalu`;
};

// Potong text panjang => ex: "Product name very long..." 
export const shortenText = (text: string, max = 50): string => {
  return text.length > max ? text.substring(0, max) + "..." : text;
};

// Format ID Order => ex: TR-20250101-39281
export const generateOrderId = (): string => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.floor(10000 + Math.random() * 90000);
  return `TR-${date}-${random}`;
};
