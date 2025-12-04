import ProductCard from "@/components/ProductCard";

const products = [
  {
    id: "1",
    name: "Sneakers Putih Premium",
    price: 250000,
    image: "/products/shoes1.jpg",
    category: "Fashion",
  },
  {
    id: "2",
    name: "Kemeja Slim Fit",
    price: 180000,
    image: "/products/shirt1.jpg",
    category: "Fashion",
  },
  {
    id: "3",
    name: "Smartwatch Z Series",
    price: 550000,
    image: "/products/watch1.jpg",
    category: "Elektronik",
  },
  {
    id: "4",
    name: "Headphone Bass HD",
    price: 320000,
    image: "/products/headphone1.jpg",
    category: "Elektronik",
  },
];

export default function HomePage() {
  return (
    <div className="px-4 py-6">
      <h2 className="text-xl font-bold mb-4">Produk Terbaru</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}