// trendrush/lib/products.ts

export type Product = {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category?: string
  description?: string
  discount?: number
  stock?: number
  sold?: number
}

// Dummy database (bisa diganti dengan fetch API / database asli)
export const products: Product[] = [
  {
    id: "1",
    name: "Smart Watch Pro Max",
    price: 199000,
    originalPrice: 399000,
    discount: 50,
    image: "/products/watch.jpg",
    category: "Gadget",
    description: "Smartwatch premium dengan fitur lengkap untuk olahraga dan kesehatan.",
    stock: 120,
    sold: 58,
  },
  {
    id: "2",
    name: "Wireless Earbuds ANC",
    price: 149000,
    originalPrice: 299000,
    discount: 50,
    image: "/products/earbuds.jpg",
    category: "Audio",
    description: "Earbuds nirkabel dengan Active Noise Cancelling dan bass powerful.",
    stock: 80,
    sold: 40,
  },
  {
    id: "3",
    name: "Mini Portable Blender",
    price: 99000,
    originalPrice: 199000,
    discount: 50,
    image: "/products/blender.jpg",
    category: "Home",
    description: "Blender portabel untuk jus segar kapan saja dan di mana saja.",
    stock: 150,
    sold: 70,
  },
]

// Ambil semua produk
export const getProducts = async () => {
  return products
}

// Ambil produk berdasarkan ID
export const getProductById = async (id: string) => {
  return products.find((p) => p.id === id)
}

// Ambil produk berdasarkan kategori
export const getProductsByCategory = async (category: string) => {
  return products.filter((p) => p.category === category)
}

// Pencarian produk
export const searchProducts = async (query: string) => {
  return products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  )
}
