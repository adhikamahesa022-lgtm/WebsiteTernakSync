
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Leaf,
  Menu,
  MapPin,
  Weight,
  Clock3,
  Wifi,
  Thermometer,
  Droplets,
  Smartphone,
  CheckCircle2,
  Mail,
  Globe,
  AtSign,
} from "lucide-react";

const livestock = [
  {
    id: "TS-S001",
    name: "Sapi Limousin",
    type: "Sapi",
    weight: "650 kg",
    age: "2,5 tahun",
    price: "Rp28.500.000",
    location: "Garut, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=900",
    demo: true,
  },
  {
    id: "TS-K002",
    name: "Kambing Boer",
    type: "Kambing",
    weight: "85 kg",
    age: "1,5 tahun",
    price: "Rp5.500.000",
    location: "Tasikmalaya, Jawa Barat",
    image:
      "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=900",
    demo: true,
  },
  {
    id: "TS-D003",
    name: "Domba Garut",
    type: "Domba",
    weight: "75 kg",
    age: "2 tahun",
    price: "Rp4.800.000",
    location: "Malangbong, Garut",
    image:
      "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=900",
    demo: true,
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Informasi Terverifikasi",
    desc: "Informasi peternak dan data ternak melalui proses verifikasi platform.",
  },
  {
    icon: Activity,
    title: "Smart Monitoring",
    desc: "Pantau suhu dan kelembapan lingkungan kandang melalui teknologi IoT.",
  },
  {
    icon: Leaf,
    title: "Marketplace Digital",
    desc: "Jelajahi berbagai pilihan ternak dari peternakan yang terdaftar.",
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F8FAF8] text-[#172B24]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087B50] text-white">
              <Leaf size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Ternak<span className="text-[#087B50]">Sync.</span>
              </h1>
              <p className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                Smart Livestock Ecosystem
              </p>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 lg:flex">
            <a href="/" className="text-[#087B50]">
              Beranda
            </a>
            <a href="/katalog" className="hover:text-[#087B50]">
              Katalog
            </a>
            <a href="#fitur" className="hover:text-[#087B50]">
              Fitur
            </a>
            <a href="#cara-kerja" className="hover:text-[#087B50]">
              Cara Kerja
            </a>
            <a href="#tentang" className="hover:text-[#087B50]">
              Tentang Kami
            </a>
          </div>

          {/* DESKTOP BUTTONS */}
          <div className="hidden items-center gap-3 sm:flex">
            <a href="/login" className="px-4 py-2 text-sm font-semibold">
              Masuk
            </a>
            <a
              href="/register"
              className="rounded-xl bg-[#087B50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#065E3D]"
            >
              Mulai Sekarang{" "}
              <ArrowUpRight className="ml-1 inline" size={16} />
            </a>
          </div>

          {/* HAMBURGER BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-gray-200 p-2 text-[#087B50] lg:hidden"
            aria-label="Buka atau tutup menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <span className="text-xl font-bold">×</span>
            ) : (
              <Menu size={23} />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-white px-6 py-5 shadow-lg lg:hidden">
            <div className="flex flex-col gap-5 text-sm font-semibold text-gray-700">
              <a href="/" onClick={() => setMobileMenuOpen(false)}>
                Beranda
              </a>

              <a
                href="/katalog"
                onClick={() => setMobileMenuOpen(false)}
              >
                Katalog Ternak
              </a>

              <a href="#fitur" onClick={() => setMobileMenuOpen(false)}>
                Fitur
              </a>

              <a
                href="#cara-kerja"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cara Kerja
              </a>

              <a href="#tentang" onClick={() => setMobileMenuOpen(false)}>
                Tentang Kami
              </a>

              <div className="flex gap-3 border-t border-gray-100 pt-5">
                <a
                  href="/login"
                  className="flex-1 rounded-xl border border-gray-200 py-3 text-center"
                >
                  Masuk
                </a>

                <a
                  href="/register"
                  className="flex-1 rounded-xl bg-[#087B50] py-3 text-center text-white"
                >
                  Daftar
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0D3025]">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0D3025] via-[#0D3025]/95 to-[#0D3025]/45" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-emerald-100">
              <span className="h-2 w-2 rounded-full bg-[#D6B66A]" />
              Smart Livestock & Digital Marketplace
            </div>

            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Masa Depan
              <span className="block text-[#A7D9B9]">
                Peternakan
              </span>
              Ada di Sini.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-emerald-50/75">
              Temukan ternak berkualitas, kenali peternaknya, dan pantau
              kondisi lingkungan kandang melalui satu ekosistem digital
              yang lebih transparan dan terpercaya.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/katalog"
                className="rounded-xl bg-[#D6B66A] px-7 py-4 font-bold text-[#183527] transition hover:bg-[#E8CB86]"
              >
                Jelajahi Ternak{" "}
                <ArrowRight className="ml-2 inline" size={18} />
              </a>

              <a
                href="/register"
                className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Daftar Peternak
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/15 pt-7">
              <div>
                <p className="text-2xl font-bold text-white">IoT</p>
                <p className="mt-1 text-xs text-emerald-100/60">
                  Smart Monitoring
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-white">Digital</p>
                <p className="mt-1 text-xs text-emerald-100/60">
                  Livestock Marketplace
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-white">Trust</p>
                <p className="mt-1 text-xs text-emerald-100/60">
                  Transparent Information
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="overflow-hidden rounded-[32px] border border-white/20 p-2 shadow-2xl">
              <div
                className="h-[440px] rounded-[26px] bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=1200)",
                }}
              />
            </div>

            <div className="absolute -bottom-7 -left-10 rounded-2xl border border-white/60 bg-white p-5 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-3 text-[#087B50]">
                  <Activity size={25} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">Smart Technology</p>
                  <p className="font-bold">IoT Ready Ecosystem</p>
                  <p className="mt-1 text-[10px] text-gray-400">
                    Integrasi perangkat ESP32
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="fitur" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[3px] text-[#087B50]">
            Why TernakSync
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Satu Platform, Banyak Kemudahan.
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            Menghubungkan peternak dan pembeli dengan informasi yang lebih
            transparan melalui teknologi digital.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -7 }}
              className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#087B50]">
                <item.icon size={27} />
              </div>

              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-gray-500">{item.desc}</p>

              <p className="mt-6 flex items-center gap-2 text-sm font-bold text-[#087B50]">
                Explore feature <ArrowUpRight size={16} />
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MARKETPLACE PREVIEW */}
      <section id="katalog" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-sm font-bold uppercase tracking-[3px] text-[#087B50]">
                Livestock Marketplace
              </p>

              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
                Temukan Ternak Pilihan.
              </h2>

              <p className="mt-3 text-gray-500">
                Kenali informasi ternak sebelum mengajukan pemesanan.
              </p>
            </div>

            <a href="/katalog" className="font-bold text-[#087B50]">
              Lihat Semua{" "}
              <ArrowRight className="ml-1 inline" size={17} />
            </a>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {livestock.map((animal) => (
              <motion.article
                key={animal.id}
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-gray-100">
                  <div
                    className="h-full w-full bg-cover bg-center transition duration-500 hover:scale-105"
                    style={{
                      backgroundImage: `url(${animal.image})`,
                    }}
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#087B50]">
                    {animal.type}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full bg-[#D6B66A] px-3 py-2 text-[10px] font-bold text-[#183527]">
                    DEMO
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">
                      {animal.id}
                    </span>

                    <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 size={14} />
                      Contoh listing
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold">
                    {animal.name}
                  </h3>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-500">
                    <p>
                      <Weight className="mr-2 inline" size={16} />
                      {animal.weight}
                    </p>

                    <p>
                      <Clock3 className="mr-2 inline" size={16} />
                      {animal.age}
                    </p>

                    <p className="col-span-2">
                      <MapPin className="mr-2 inline" size={16} />
                      {animal.location}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t pt-5">
                    <div>
                      <p className="text-xs text-gray-400">Harga contoh</p>
                      <p className="mt-1 text-xl font-extrabold text-[#087B50]">
                        {animal.price}
                      </p>
                    </div>

                    <a
                      href="/katalog"
                      className="rounded-xl bg-[#087B50] p-3 text-white transition hover:bg-[#065E3D]"
                      aria-label="Lihat katalog"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="mt-6 text-xs text-gray-400">
            *Seluruh listing di atas adalah data ilustrasi DEMO, bukan
            penawaran ternak nyata.
          </p>
        </div>
      </section>

      {/* IOT */}
      <section id="cara-kerja" className="bg-[#EFF6F0] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[3px] text-[#087B50]">
              Smart Farm Technology
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Peternakan Lebih Terhubung dengan Teknologi IoT.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              TernakSync dirancang untuk mengintegrasikan ESP32 dengan sensor
              lingkungan kandang. Data suhu dan kelembapan dapat dipantau
              secara digital melalui dashboard.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Pemantauan suhu lingkungan kandang",
                "Pemantauan kelembapan secara berkala",
                "Riwayat pembacaan sensor",
                "Status koneksi perangkat IoT",
              ].map((text) => (
                <p
                  key={text}
                  className="flex items-center gap-3 font-medium"
                >
                  <CheckCircle2 className="text-[#087B50]" size={20} />
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] bg-[#10382B] p-8 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-100/60">
                  IoT Dashboard Preview
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  Farm Environment
                </h3>
              </div>

              <Wifi className="text-[#D6B66A]" size={25} />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Thermometer className="text-[#D6B66A]" size={25} />
                <p className="mt-5 text-sm text-emerald-100/60">
                  Temperature
                </p>
                <p className="mt-1 text-3xl font-bold">-- °C</p>
                <p className="mt-2 text-xs text-emerald-100/50">
                  Menunggu perangkat
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Droplets className="text-blue-300" size={25} />
                <p className="mt-5 text-sm text-emerald-100/60">
                  Humidity
                </p>
                <p className="mt-1 text-3xl font-bold">-- %</p>
                <p className="mt-2 text-xs text-emerald-100/50">
                  Menunggu perangkat
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-dashed border-white/20 p-5">
              <div className="flex items-center gap-3">
                <Smartphone className="text-[#D6B66A]" size={22} />
                <div>
                  <p className="font-semibold">ESP32 Device</p>
                  <p className="text-xs text-emerald-100/50">
                    Belum terhubung · Preview
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-xs text-emerald-100/50">
              Tampilan demonstrasi. Belum menerima data sensor asli.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="tentang" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-[32px] bg-[#087B50] px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-emerald-100">
            Join TernakSync
          </p>

          <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">
            Saatnya Peternakan Melangkah Lebih Jauh.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-emerald-50/80">
            Bangun koneksi digital antara peternak dan pembeli bersama
            ekosistem peternakan yang lebih transparan.
          </p>

          <a
            href="/register"
            className="mt-9 inline-flex items-center rounded-xl bg-[#D6B66A] px-8 py-4 font-bold text-[#183527] transition hover:bg-[#E8CB86]"
          >
            Bergabung Sekarang <ArrowRight className="ml-2" size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0D3025] px-6 py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-2xl font-extrabold">
              Ternak<span className="text-[#A7D9B9]">Sync.</span>
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-7 text-emerald-100/60">
              Ekosistem digital untuk peternakan modern yang menghubungkan
              teknologi, peternak, dan konsumen.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Navigasi</h3>

            <div className="mt-5 space-y-3 text-sm text-emerald-100/60">
              <p>
                <a href="/katalog">Katalog Ternak</a>
              </p>
              <p>
                <a href="#fitur">Fitur</a>
              </p>
              <p>
                <a href="#cara-kerja">Teknologi IoT</a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Informasi</h3>

            <div className="mt-5 space-y-3 text-sm text-emerald-100/60">
              <p>Tentang Kami</p>
              <p>Kebijakan Privasi</p>
              <p>Syarat dan Ketentuan</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Hubungi Kami</h3>

            <div className="mt-5 flex gap-4 text-emerald-100/60">
              <Mail />
              <Globe />
              <AtSign />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-emerald-100/40">
          © 2026 TernakSync. Smart Livestock Ecosystem.
        </div>
      </footer>
    </main>
  );
}
