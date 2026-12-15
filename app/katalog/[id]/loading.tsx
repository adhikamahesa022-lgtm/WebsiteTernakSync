
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8faf8]">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />

        <h2 className="mt-5 text-xl font-bold text-[#172b24]">
          Memuat Detail Ternak
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Sedang menyiapkan informasi ternak...
        </p>
      </div>
    </main>
  );
}
