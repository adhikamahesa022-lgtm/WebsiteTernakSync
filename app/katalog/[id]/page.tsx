
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Weight,
  Tag,
  ShieldCheck,
  Thermometer,
  Droplets,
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
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1200",
  },
  {
    id: 2,
    name: "Sapi Simmental",
    type: "Sapi",
    weight: 500,
    price: 32000000,
    location: "Tasikmalaya, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=1200",
  },
  {
    id: 3,
    name: "Kambing Boer",
    type: "Kambing",
    weight: 65,
    price: 3500000,
    location: "Garut, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=1200",
  },
  {
    id: 4,
    name: "Kambing Etawa",
    type: "Kambing",
    weight: 55,
    price: 2800000,
    location: "Bandung, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=1200",
  },
  {
    id: 5,
    name: "Domba Garut",
    type: "Domba",
    weight: 45,
    price: 2500000,
    location: "Garut, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=1200",
  },
  {
    id: 6,
    name: "Domba Merino",
    type: "Domba",
    weight: 50,
    price: 3000000,
    location: "Sumedang, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=1200",
  },
];

const formatRupiah = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default async function DetailTernakPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const animal = livestock.find(
    (item) => item.id === Number(id)
  );

  if (!animal) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8faf8] px-5">
        <div className="text-center">
          <h1 className="text-3xl font-black text-gray-800">
            Ternak Tidak Ditemukan
          </h1>

          <p className="mt-3 text-gray-500">
            Data ternak yang kamu cari tidak tersedia.
          </p>

          <Link
            href="/katalog"
            className="mt-6 inline-flex rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white"
          >
            Kembali ke Katalog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8faf8] text-[#172b24]">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-black text-emerald-800">
            Ternak<span className="text-amber-500">Sync.</span>
          </Link>

          <Link
            href="/katalog"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-emerald-700"
          >
            <ArrowLeft size={17} />
            Kembali ke Katalog
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-700">
          Digital Livestock Marketplace
        </p>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-3xl bg-gray-200 shadow-sm">
              <img
                src={animal.image}
                alt={animal.name}
                className="h-[320px] w-full object-cover md:h-[480px]"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-800">
                {animal.type}
              </span>

              <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">
                DATA DEMO
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-black md:text-4xl">
              {animal.name}
            </h1>

            <div className="mt-5 flex items-center gap-2 text-gray-500">
              <MapPin size={19} className="text-emerald-700" />
              {animal.location}
            </div>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-gray-400">
                HARGA DEMO
              </p>

              <p className="mt-2 text-3xl font-black text-emerald-800">
                {formatRupiah(animal.price)}
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Harga simulasi untuk pengembangan website.
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-bold">
                Informasi Ternak
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <Weight className="mb-3 text-emerald-700" size={24} />
                  <p className="text-sm text-gray-400">Berat</p>
                  <p className="mt-1 font-bold">{animal.weight} kg</p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <Tag className="mb-3 text-emerald-700" size={24} />
                  <p className="text-sm text-gray-400">Kategori</p>
                  <p className="mt-1 font-bold">{animal.type}</p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <MapPin className="mb-3 text-emerald-700" size={24} />
                  <p className="text-sm text-gray-400">Lokasi</p>
                  <p className="mt-1 text-sm font-bold">
                    {animal.location}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5">
                  <ShieldCheck className="mb-3 text-emerald-700" size={24} />
                  <p className="text-sm text-gray-400">Status Data</p>
                  <p className="mt-1 font-bold">Simulasi</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-bold">
                Informasi IoT Kandang
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Data sensor kandang akan ditampilkan di sini setelah
                perangkat IoT TernakSync terhubung.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-gray-50 p-4">
                  <Thermometer className="mb-2 text-orange-500" size={22} />
                  <p className="text-xs text-gray-400">Suhu Kandang</p>
                  <p className="mt-1 font-bold">Belum tersedia</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <Droplets className="mb-2 text-blue-500" size={22} />
                  <p className="text-xs text-gray-400">Kelembapan</p>
                  <p className="mt-1 font-bold">Belum tersedia</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <p className="text-sm leading-6 text-amber-900">
                Informasi pada halaman ini masih menggunakan data
                simulasi. Data peternak, usia, riwayat perawatan,
                dan sensor belum terhubung ke database maupun perangkat IoT.
              </p>
            </div>

            <Link
              href="/katalog"
              className="mt-6 flex w-full items-center justify-center rounded-xl border border-emerald-700 px-5 py-3 font-bold text-emerald-800 transition hover:bg-emerald-50"
            >
              Kembali ke Katalog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
