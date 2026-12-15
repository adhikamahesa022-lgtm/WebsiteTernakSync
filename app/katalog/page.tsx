
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Weight,
  ArrowLeft,
  SlidersHorizontal,
  ArrowRight,
} from "lucide-react";

const livestock = [
  {
    id: 1,
    name: "Sapi Limousin",
    type: "Sapi",
    weight: 450,
    price: 28500000,
    location: "Garut, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=900",
  },
  {
    id: 2,
    name: "Sapi Simmental",
    type: "Sapi",
    weight: 500,
    price: 32000000,
    location: "Tasikmalaya, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=900",
  },
  {
    id: 3,
    name: "Kambing Boer",
    type: "Kambing",
    weight: 65,
    price: 3500000,
    location: "Garut, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=900",
  },
  {
    id: 4,
    name: "Kambing Etawa",
    type: "Kambing",
    weight: 55,
    price: 2800000,
    location: "Bandung, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=900",
  },
  {
    id: 5,
    name: "Domba Garut",
    type: "Domba",
    weight: 45,
    price: 2500000,
    location: "Garut, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=900",
  },
  {
    id: 6,
    name: "Domba Merino",
    type: "Domba",
    weight: 50,
    price: 3000000,
    location: "Sumedang, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=900",
  },
];

const formatRupiah = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function KatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [sort, setSort] = useState("default");

  const filteredLivestock = useMemo(() => {
    let result = livestock.filter((animal) => {
      const matchesSearch =
        animal.name.toLowerCase().includes(search.toLowerCase()) ||
        animal.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "Semua" || animal.type === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "weight") {
      result.sort((a, b) => b.weight - a.weight);
    }

    return result;
  }, [search, category, sort]);

  return (
    <main className="min-h-screen bg-[#f8faf8] text-[#172b24]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-black text-emerald-800">
            Ternak<span className="text-amber-500">Sync.</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-emerald-700"
          >
            <ArrowLeft size={17} />
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
            Digital Livestock Marketplace
          </p>

          <h1 className="text-3xl font-black md:text-5xl">
            Temukan Ternak <span className="text-emerald-700">Terbaik.</span>
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-gray-500">
            Jelajahi berbagai pilihan ternak dari mitra peternak.
            Temukan informasi harga, berat, dan lokasi dalam satu tempat.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari nama ternak atau lokasi..."
                className="w-full rounded-xl border border-gray-200 py-3.5 pl-12 pr-4 outline-none transition focus:border-emerald-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal size={19} className="text-emerald-700" />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none focus:border-emerald-600"
              >
                <option value="default">Urutan Default</option>
                <option value="low">Harga Terendah</option>
                <option value="high">Harga Tertinggi</option>
                <option value="weight">Berat Terbesar</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {["Semua", "Sapi", "Kambing", "Domba"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  category === item
                    ? "bg-emerald-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-emerald-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Daftar Ternak</h2>
            <p className="mt-1 text-sm text-gray-500">
              Menampilkan {filteredLivestock.length} pilihan ternak
            </p>
          </div>
        </div>

        {filteredLivestock.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLivestock.map((animal) => (
              <article
                key={animal.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-56 bg-gray-100">
                  <img
                    src={animal.image}
                    alt={animal.name}
                    className="h-full w-full object-cover"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white">
                    {animal.type}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800">
                    DEMO
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold">{animal.name}</h3>

                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                    <Weight size={17} className="text-emerald-700" />
                    Berat sekitar {animal.weight} kg
                  </div>

                  <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={17} className="text-emerald-700" />
                    {animal.location}
                  </div>

                  <div className="my-5 border-t border-gray-100" />

                  <p className="text-xs font-semibold text-gray-400">
                    HARGA DEMO
                  </p>

                  <p className="mt-1 text-2xl font-black text-emerald-800">
                    {formatRupiah(animal.price)}
                  </p>

                  <p className="mt-3 text-xs leading-5 text-gray-400">
                    Contoh data untuk pengembangan website, bukan penawaran
                    ternak sungguhan.
                  </p>

                  <Link
                    href={`/katalog/${animal.id}`}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800"
                  >
                    Lihat Detail
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
            <Search className="mx-auto mb-4 text-gray-400" size={35} />

            <h3 className="text-lg font-bold">Ternak tidak ditemukan</h3>

            <p className="mt-2 text-sm text-gray-500">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("Semua");
                setSort("default");
              }}
              className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white"
            >
              Reset Pencarian
            </button>
          </div>
        )}

        <p className="mt-10 text-center text-xs leading-6 text-gray-400">
          TernakSync — Data katalog saat ini merupakan data simulasi untuk
          keperluan pengembangan.
        </p>
      </section>
    </main>
  );
}
