export default function ThankYouPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4">Terima Kasih!</h1>
        <p className="text-gray-600 mb-6">
          Pesanan kamu sudah berhasil dibuat. Kami akan segera memproses dan
          mengirimkan pesanan ke alamat yang kamu berikan.
        </p>

        <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-6">
          Pesanan kamu sedang diproses 🚚
        </div>

        <a
          href="/"
          className="inline-block bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800"
        >
          Kembali ke Homepage
        </a>
      </div>
    </div>
  );
}
