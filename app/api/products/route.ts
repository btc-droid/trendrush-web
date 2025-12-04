import { NextResponse } from "next/server";

// Dummy data (nanti bisa diganti dari DB)
let products = [
  {
    id: "1",
    name: "Sneakers Sport X1",
    price: 350000,
    stock: 12,
  },
  {
    id: "2",
    name: "Hoodie Streetwear Pro",
    price: 275000,
    stock: 7,
  },
];

// GET: Ambil semua produk
export async function GET() {
  return NextResponse.json({
    success: true,
    data: products,
  });
}

// POST: Tambah produk baru
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, price, stock } = body;

    if (!name || !price || stock === undefined) {
      return NextResponse.json(
        { success: false, message: "Field tidak lengkap." },
        { status: 400 }
      );
    }

    const newProduct = {
      id: String(Date.now()),
      name,
      price,
      stock,
    };

    products.push(newProduct);

    return NextResponse.json({
      success: true,
      message: "Produk berhasil ditambahkan.",
      data: newProduct,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error menambah produk." },
      { status: 500 }
    );
  }
}
