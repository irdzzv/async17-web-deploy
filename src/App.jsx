import React, { useEffect, useMemo, useState } from "react";

const pages = {
  beranda: "#/beranda",
  profil: "#/profil",
  berita: "#/berita",
  umkm: "#/umkm",
  statistik: "#/statistik",
  surat: "#/surat",
  daftar: "#/daftar-umkm",
  aspirasi: "#/aspirasi",
};

const products = [
  {
    name: "Sambal Pecel Khas Kediri",
    category: "Kuliner",
    location: "Dusun Sukorejo",
    description:
      "Bumbu pecel otentik gurih pedas siap seduh air hangat. Awet disimpan hingga 3 bulan di dalam freezer.",
    price: "Rp. 25.000 / 500gr",
  },
  {
    name: "Sambal Pecel Khas Kediri",
    category: "Kuliner",
    location: "Dusun Sukorejo",
    description:
      "Bumbu pecel otentik gurih pedas siap seduh air hangat. Awet disimpan hingga 3 bulan di dalam freezer.",
    price: "Rp. 25.000 / 500gr",
  },
  {
    name: "Sambal Pecel Khas Kediri",
    category: "Kuliner",
    location: "Dusun Sukorejo",
    description:
      "Bumbu pecel otentik gurih pedas siap seduh air hangat. Awet disimpan hingga 3 bulan di dalam freezer.",
    price: "Rp. 25.000 / 500gr",
  },
  {
    name: "Sambal Pecel Khas Kediri",
    category: "Kuliner",
    location: "Dusun Sukorejo",
    description:
      "Bumbu pecel otentik gurih pedas siap seduh air hangat. Awet disimpan hingga 3 bulan di dalam freezer.",
    price: "Rp. 25.000 / 500gr",
  },
];

const newsItems = [
  {
    date: "27 Okt 2026",
    location: "Dusun Purwoharjo",
    title: "Pemotor Terpleset Limbah Blotong di Purwokerto",
    excerpt:
      "Dua pengendara sepeda motor terluka setelah terpeleset tumpahan limbah blotong di jalan raya Dusun Purwoharjo.",
    readTime: "2 menit membaca",
  },
  {
    date: "15 Okt 2026",
    location: "Ngadiluwih",
    title: "Pasar Ngadiluwih Siap Beroperasi 24 Jam, Tampung 714 Pedagang",
    excerpt:
      "Pasar Ngadiluwih akan mengadopsi pola operasional Pasar Wates dengan membagi aktivitas perdagangan.",
    readTime: "2 menit membaca",
  },
  {
    date: "13 Okt 2026",
    location: "Desa Dukuh",
    title: "Warga Desa Dukuh Mendatangi Rumah Aktivis LSM di Mojo",
    excerpt:
      "Aksi ini dipicu oleh unggahan di media sosial milik AF yang menjadi perhatian warga.",
    readTime: "4 menit membaca",
  },
];

const officials = {
  head: { role: "Kepala Desa", name: "L. Ragil Panca Yugha" },
  secretary: { role: "Sekretaris Desa", name: "Lutfi Syarif" },
  assistants: [
    { role: "Kasi Pemerintahan", name: "Siti Zulaihah" },
    { role: "Kasi Kesejahteraan", name: "Ahmad Fiore Yoke A." },
    { role: "Kasi Pelayanan", name: "M. Rois Syaifudin" },
  ],
  administration: [
    { role: "Kaur TU & Umum", name: "M. H. Farhan F." },
    { role: "Kaur Keuangan", name: "Sohibatul Ulum" },
    { role: "Kaur Perencanaan", name: "Syahrul Romadoni" },
  ],
  hamlets: [
    { role: "Kasun Ngadiluwih", name: "Ahmad Shofiyulloh" },
    { role: "Kasun Ngadiloyo", name: "Mawardi" },
  ],
  staff: [
    { role: "Staff IT Desa", name: "Wildan Hudzaifi" },
    { role: "Staff IT Desa", name: "Endah Triwahyuningsih" },
  ],
};

function Arrow({ className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className={className}>
      <path
        d="M4.2 10h11.2m-4.5-4.5 4.5 4.5-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhotoPlaceholder({ className = "" }) {
  return (
    <div
      aria-label="Tempat foto"
      className={`grid min-h-32 w-full place-items-center rounded-[inherit] bg-[#dfaa7c] text-cocoa ${className}`}
      role="img"
    >
      <svg aria-hidden="true" className="h-10 w-10" viewBox="0 0 32 32" fill="none">
        <rect
          x="5.5"
          y="6.5"
          width="21"
          height="19"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="13" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="m8 22 5.2-5 3.2 2.8 3.5-3.3L24 21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const [activeRoute, setActiveRoute] = useState(() => resolvePage(window.location.hash));
  const serviceLinks = [
    ["Panduan Surat", pages.surat],
    ["Daftar UMKM", pages.daftar],
    ["Aspirasi", pages.aspirasi],
  ];
  const navLinks = [
    ["Beranda", pages.beranda],
    ["Profil Desa", pages.profil],
    ["Berita", pages.berita],
    ["Katalog UMKM", pages.umkm],
  ];

  useEffect(() => {
    const updateRoute = () => setActiveRoute(resolvePage(window.location.hash));
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className="fixed inset-x-1 top-1 z-40">
      <div className={`rounded-[34px] bg-cream shadow-soft ${menuOpen ? "overflow-hidden" : ""}`}>
        <div className="grid h-[64px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
          <a href={pages.beranda} className="justify-self-start font-display text-[19px] font-bold leading-none text-cocoa sm:text-[22px]">
            PojokNgadiluwih
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
            {navLinks.map(([label, href]) => (
              <a
                aria-current={href === pages[activeRoute] ? "page" : undefined}
                className={`whitespace-nowrap text-[12px] transition hover:text-clay-dark lg:text-[13px] ${
                  href === pages[activeRoute] ? "font-bold text-cocoa underline underline-offset-4" : "text-cocoa/75"
                }`}
                href={href}
                key={label}
              >
                {label}
              </a>
            ))}
            <div className="relative">
              <button
                aria-expanded={servicesOpen}
                className={`whitespace-nowrap text-[12px] transition hover:text-clay-dark lg:text-[13px] ${
                  ["surat", "daftar", "aspirasi"].includes(activeRoute) ? "font-bold text-cocoa underline underline-offset-4" : "text-cocoa/75"
                }`}
                onClick={() => setServicesOpen((open) => !open)}
                type="button"
              >
                Layanan
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full mt-5 w-48 rounded-xl border border-cocoa/10 bg-cream p-2 shadow-soft">
                  {serviceLinks.map(([label, href]) => (
                    <a
                      className="block rounded-lg px-3 py-2.5 text-xs text-cocoa hover:bg-cream-deep"
                      href={href}
                      key={label}
                      onClick={() => setServicesOpen(false)}
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              aria-current={activeRoute === "statistik" ? "page" : undefined}
              className={`whitespace-nowrap text-[12px] transition hover:text-clay-dark lg:text-[13px] ${
                activeRoute === "statistik" ? "font-bold text-cocoa underline underline-offset-4" : "text-cocoa/75"
              }`}
              href={pages.statistik}
            >
              Demografi
            </a>
          </nav>

          <div className="flex items-center justify-self-end gap-3">
            <button
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className="grid h-9 w-9 place-items-center rounded-full border border-cocoa/20 text-cocoa lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? "×" : "☰"}
            </button>
            <button
              aria-label={darkMode ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              aria-pressed={darkMode}
              className="relative flex h-10 w-[74px] items-center rounded-full border-2 border-cocoa p-1 transition-colors"
              onClick={() => setDarkMode((enabled) => !enabled)}
              type="button"
            >
              <span className={`grid h-7 w-7 place-items-center rounded-full bg-clay-dark text-cream transition-transform ${darkMode ? "translate-x-0" : "translate-x-[34px]"}`}>
                {darkMode ? (
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <circle cx="10" cy="10" r="3.1" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4M5.6 14.4l-1.4 1.4m11.6 0-1.4-1.4M5.6 5.6 4.2 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                )}
              </span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Navigasi seluler" className="border-t border-cocoa/10 px-6 py-3 lg:hidden">
            {[...navLinks, ["Demografi", pages.statistik], ...serviceLinks].map(([label, href]) => (
              <a
                className="block border-b border-cocoa/10 py-3 text-sm text-cocoa last:border-0"
                href={href}
                key={label}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function PageTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-9 max-w-3xl">
      {eyebrow && <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay-dark">{eyebrow}</p>}
      <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] text-cocoa sm:text-5xl">{title}</h1>
      {description && <p className="mt-4 max-w-2xl text-sm leading-7 text-cocoa/75">{description}</p>}
    </div>
  );
}

function MetricCard({ label, value, detail }) {
  return (
    <article className="rounded-2xl bg-gradient-to-br from-[#e7b58d] to-[#f6e8d1] p-5">
      <p className="font-display text-[10px] font-bold uppercase text-cocoa">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold leading-none text-cocoa">{value}</p>
      <p className="mt-2 text-[10px] font-semibold text-clay-dark">{detail}</p>
    </article>
  );
}

function Calendar() {
  const days = [
    28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
  ];
  return (
    <section className="rounded-2xl bg-white p-5 sm:p-7">
      <h2 className="font-display text-3xl font-bold text-clay">Agenda Terkini</h2>
      <p className="mt-2 font-display text-base text-cocoa">Dapatkan informasi agenda bulanan disini</p>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-cream px-4 py-3">
        <button aria-label="Bulan sebelumnya" className="text-xl text-cocoa" type="button">‹</button>
        <span className="font-sans text-lg font-semibold text-cocoa">Oktober 2026</span>
        <button aria-label="Bulan berikutnya" className="text-xl text-cocoa" type="button">›</button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-y-2 text-center">
        {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min", ...days].map((day, index) => (
          <span
            className={`grid min-h-9 place-items-center text-xs sm:text-sm ${
              typeof day === "number" && (day === 4 || day === 11 || day === 18 || day === 25)
                ? "font-bold text-red-600"
                : typeof day === "number" && index < 10
                  ? "text-cocoa/35"
                  : "text-cocoa"
            }`}
            key={`${day}-${index}`}
          >
            {day}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-cream px-4 py-3">
        <div>
          <p className="font-display text-xs font-bold text-clay">Agenda bulan ini</p>
          <p className="mt-1 font-display text-sm text-cocoa">Pameran UMKM di Desa Ngadiluwih</p>
        </div>
        <span className="shrink-0 rounded-full border border-clay px-3 py-1 text-[9px] text-clay">20 Okt</span>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="bg-clay">
        <div className="page-wrap grid min-h-[calc(100svh-84px)] items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.13em] text-cocoa sm:text-[11px]">
              <span className="rounded-full bg-cocoa/10 px-4 py-2 font-semibold">Portal layanan desa</span>
              <span aria-hidden="true" className="h-5 w-px bg-cocoa/35" />
              <span>Kecamatan Ngadiluwih, Kab. Kediri</span>
            </div>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[.98] tracking-[-0.035em] text-cocoa sm:mt-6 sm:text-7xl">
              Layanan Desa
              <br />
              <span className="italic">Ngadiluwih</span>
            </h1>
            <p className="mt-6 max-w-xl font-display text-lg leading-8 text-cocoa/85">
              Selamat datang di PojokNgadiluwih. Akses layanan administrasi desa,
              temukan produk UMKM lokal terbaik dengan pesan langsung via
              WhatsApp, dan manfaatkan asisten AI kami.
            </p>
            <div className="mt-7 max-w-xl rounded-2xl border border-cocoa/20 bg-cocoa/10 px-5 py-4">
              <p className="text-[10px] font-bold uppercase tracking-wide text-cocoa">Desa Ngadiluwih</p>
              <p className="mt-2 text-sm leading-6 text-cocoa/80">
                Ngadiluwih adalah desa yang asri, guyub rukun, dan bertumbuh maju
                berdaya saing bersama seluruh warganya.
              </p>
            </div>
            <label className="mt-6 flex max-w-xl items-center gap-3 rounded-full bg-cream px-5 py-3.5 shadow-sm">
              <input
                aria-label="Pencarian"
                className="min-w-0 flex-1 bg-transparent text-sm text-cocoa outline-none placeholder:text-cocoa/65"
                placeholder="Pencarian..."
              />
              <svg aria-hidden="true" className="h-6 w-6 text-cocoa" viewBox="0 0 24 24" fill="none">
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="2.3" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
              </svg>
            </label>
          </div>
          <div className="relative mx-auto w-full max-w-[460px] md:ml-auto">
            <PhotoPlaceholder className="aspect-square min-h-0 rounded-[32px] bg-cream sm:min-h-0" />
            <div className="absolute -bottom-5 left-0 right-0 flex items-center justify-between gap-3 rounded-full border border-cream/80 bg-clay px-4 py-3 text-[9px] font-semibold text-cream shadow-sm sm:px-5 sm:text-[10px]">
              <span className="flex min-w-0 items-center gap-2 whitespace-nowrap">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                Pelayanan Kantor Terbuka
              </span>
              <span className="shrink-0 whitespace-nowrap">08.00 - 16.00 WIB</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 sm:py-20">
        <div className="page-wrap grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
          <Calendar />
          <div>
            <div className="rounded-full bg-clay px-7 py-3 text-center font-display text-3xl font-bold text-cream">
              Tentang Website
            </div>
            <div className="mt-4 rounded-[26px] border-2 border-clay p-6 sm:p-8">
              <p className="font-display text-lg leading-8 text-cocoa">
                <strong className="text-clay">PojokNgadiluwih</strong> adalah
                platform digital resmi Desa Ngadiluwih yang dirancang untuk
                mewujudkan pelayanan publik yang modern, transparan, dan
                terpadu. Website ini hadir sebagai pusat informasi desa,
                layanan administrasi online, serta wadah promosi bagi UMKM
                lokal untuk mendorong perekonomian warga.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <MetricCard label="Penduduk" value="6.420+" detail="Jiwa terdata" />
              <MetricCard label="UMKM binaan" value="85+" detail="Siap direct Whatsapp" />
              <MetricCard label="Layanan surat" value="12+" detail="Format & prosedur cepat" />
              <MetricCard label="Dusun & RW" value="4 Dusun" detail="Wilayah Desa Ngadiluwih" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-clay py-14 sm:py-20">
        <div className="page-wrap grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-4xl font-bold uppercase text-cocoa underline decoration-2 underline-offset-8">
              Katalog UMKM
            </h2>
            <div className="mt-6 rounded-[28px] border-[3px] border-cocoa bg-[#e8b88f] p-4 sm:p-6">
              {[1, 2].map((item) => (
                <article className="mb-5 overflow-hidden rounded-[24px] border border-cocoa/50 bg-cream last:mb-0" key={item}>
                  <PhotoPlaceholder className="min-h-[210px] rounded-none bg-[#dfaa7c]" />
                  <div className="p-4">
                    <h3 className="font-display text-lg font-bold text-cocoa">Kacang Oven Gurih Bu Surni</h3>
                    <p className="mt-1 font-display text-sm leading-5 text-cocoa">
                      kacang khas renyah tanpa minyak berlebih dan oleh-oleh Favorit
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-clay">Rp. 15.000/ bks</p>
                  </div>
                </article>
              ))}
              <a className="mt-4 block text-center font-display text-sm text-cocoa underline" href={pages.umkm}>Lihat semuanya</a>
            </div>
          </div>
          <article className="overflow-hidden rounded-[30px] bg-cream p-5 sm:p-8">
            <h2 className="font-display text-4xl font-bold uppercase text-cocoa">Kabar Desa</h2>
            <div className="mt-5 overflow-hidden rounded-[30px]">
              <PhotoPlaceholder className="min-h-[300px] bg-[#dfaa7c] sm:min-h-[360px]" />
            </div>
            <div className="px-1 pb-1 pt-6">
              <h3 className="font-display text-lg font-bold uppercase leading-7 text-cocoa">
                Koko Seto, dari Jalanan Kediri Menjadi Bintang Sound Horeg.
              </h3>
              <time className="mt-3 block font-display text-xs text-clay">Senin, 26 Oktober 2026</time>
              <p className="mt-3 font-display text-xs leading-6 text-cocoa">
                KEDIRI — Seto Bayu Aji, pria asal Kediri yang lebih dikenal
                sebagai Koko Seto tengah populer di kalangan pecinta sound
                horeg. Potongan videonya yang dielu-elukan warga di tengah
                karnaval bertebaran di media sosial.
              </p>
              <p className="mt-2 font-display text-xs leading-6 text-cocoa">
                Seto dikenal sebagai dancer yang tampil dalam pertunjukan sound
                system berukuran besar. Aksi tubuhnya yang energik dan ekspresif
                di depan maupun di atas kendaraan sound system menjadi tontonan
                tersendiri dalam berbagai karnaval. <a className="text-clay underline" href={pages.berita}>Selengkapnya</a>
              </p>
            </div>
          </article>
        </div>
      </section>

      <HomeAiSection />
    </>
  );
}

function HomeAiSection() {
  const popularQuestions = [
    "Nomor darurat desa",
    "Cara urus surat domisili?",
    "Jam Pelayanan balai desa",
    "Syarat bantuan UMKM",
  ];

  return (
    <section aria-labelledby="home-ai-title" className="bg-cream py-16 sm:py-[68px]">
      <div className="mx-auto grid max-w-[1016px] items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-[2.25fr_1fr] lg:gap-[38px] lg:px-0">
        <div className="rounded-[48px] bg-cocoa px-8 py-8 text-cream shadow-[0_4px_4px_rgba(82,25,8,.2)] sm:px-12 sm:pt-5 sm:pb-8">
          <p className="font-display text-[15px] font-bold underline underline-offset-2">Fitur Cerdas AI</p>
          <h2 id="home-ai-title" className="mt-3 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[44px]">
            Butuh Bantuan
            <br className="hidden lg:block" />
            Administrasi &amp; Informasi
            <br className="hidden lg:block" />
            Cepat?
          </h2>
          <p className="mt-6 max-w-[590px] text-[16px] leading-7 text-cream/75 sm:text-[18px]">
            Asisten AI PojokNgadiluwih siap menjawab pertanyaan Anda seputar
            syarat dokumen, jam buka kantor balai desa, hingga info produk
            UMKM warga selama 24 jam nonstop.
          </p>
        </div>
        <div className="flex flex-col justify-between py-3 lg:pt-4 lg:pb-0">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-cocoa">Pertanyaan populer warga:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {popularQuestions.map((question) => (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-clay/35 bg-cream-deep px-3 py-1.5 text-xs leading-4 text-cocoa" key={question}>
                  <svg aria-hidden="true" className="h-3 w-3 shrink-0 text-clay-dark" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M6.7 6.1a1.4 1.4 0 1 1 2.2 1.1c-.6.4-.9.7-.9 1.5M8 11.1v.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                  {question}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-8 lg:mt-0">
            <button
              className="flex w-full items-center justify-between gap-3 rounded-full bg-cocoa px-6 py-4 text-sm font-semibold text-cream shadow-[0_4px_5px_rgba(82,25,8,.2)] transition hover:bg-clay-dark"
              onClick={() => window.dispatchEvent(new CustomEvent("open-ai-chat"))}
              type="button"
            >
              Mulai Percakapan dengan AI <Arrow className="h-4 w-4 shrink-0" />
            </button>
            <p className="mt-3 flex items-center gap-2 pl-6 text-xs text-cocoa">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Aktif 24 Jam Siap Melayani
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-[1184px] px-5 sm:px-8 lg:mt-[62px] lg:px-0">
        <div className="h-px bg-cocoa/25" />
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-[24px] bg-cream shadow-soft">
      <PhotoPlaceholder className="min-h-[185px] rounded-none" />
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-cocoa px-3 py-1 text-[9px] text-cream">{product.category}</span>
          <span className="text-[10px] text-cocoa/65">♙ {product.location}</span>
        </div>
        <h2 className="mt-3 font-display text-base font-bold text-cocoa">{product.name}</h2>
        <p className="mt-1 min-h-10 text-[11px] leading-4 text-cocoa/65">{product.description}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-sm font-bold text-clay">{product.price}</p>
          <button className="rounded-lg bg-cocoa px-3 py-2 text-[10px] font-semibold text-cream" type="button">
            ☎ Pesan via WA
          </button>
        </div>
        <button className="mt-3 text-[10px] text-cocoa underline" type="button">Detail produk</button>
      </div>
    </article>
  );
}

function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua Kategori");
  const categories = ["Semua Kategori", "Kuliner", "Pertanian & Bibit", "Kerajinan tangan"];
  const visibleProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "Semua Kategori" || product.category === category) &&
          `${product.name} ${product.location}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [category, query],
  );

  return (
    <main className="page-shell">
      <div className="page-wrap">
        <PageTitle
          eyebrow="UMKM Desa Ngadiluwih"
          title={<>Katalog UMKM Desa <span className="italic">Ngadiluwih</span></>}
          description="Temukan produk lokal desa Ngadiluwih. Pesan langsung ke penjual via Whatsapp tanpa perantara."
        />
        <label className="flex max-w-3xl items-center gap-3 rounded-full bg-cream px-6 py-4">
          <input
            aria-label="Cari produk UMKM"
            className="min-w-0 flex-1 bg-transparent text-sm text-cocoa outline-none placeholder:text-cocoa/60"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari produk UMKM……"
            value={query}
          />
          <span aria-hidden="true" className="text-xl text-cocoa">⌕</span>
        </label>
        <div className="mt-4 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              className={`rounded-full px-5 py-3 text-xs ${
                item === category ? "bg-cocoa text-cream" : "bg-cream text-cocoa"
              }`}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, index) => <ProductCard key={`${product.name}-${index}`} product={product} />)}
        </div>
        {visibleProducts.length === 0 && (
          <p className="mt-8 rounded-xl bg-cream p-5 text-sm text-cocoa">Produk tidak ditemukan.</p>
        )}
      </div>
    </main>
  );
}

function PersonCard({ person }) {
  return (
    <div className="overflow-hidden rounded-xl border border-cocoa/25 text-center">
      <p className="bg-cocoa px-3 py-2 font-display text-xs font-bold text-cream">{person.role}</p>
      <p className="bg-clay px-3 py-2 text-xs text-cocoa">{person.name}</p>
    </div>
  );
}

function OrgChart() {
  return (
    <section className="mt-12">
      <h2 className="bg-clay px-4 py-6 font-display text-3xl font-bold leading-tight text-cocoa sm:text-4xl">
        Struktur Organisasi
        <br />
        Pemerintah Desa Ngadiluwih
      </h2>
      <div className="mt-5 overflow-x-auto rounded-[26px] bg-[#f0d7b8] p-5 sm:p-8">
        <div className="relative mx-auto h-[555px] w-full min-w-[900px] max-w-[1120px]">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full text-cocoa"
            viewBox="0 0 1120 555"
            fill="none"
            preserveAspectRatio="none"
          >
            <g stroke="currentColor" strokeWidth="3">
              <path d="M440 92V290M440 112H780V135" />
              <path d="M440 290H87V315M342 290V315M597 290V315" />
              <path d="M780 189V215H595V235M780 215V235M780 215H965V235" />
              <path d="M780 289V350H690V370M780 350H870V370" />
              <path d="M780 289V475H675V495M780 475H855V495" />
            </g>
          </svg>
          <div className="absolute left-[31.43%] top-[38px] w-[15.72%] min-w-[150px]"><PersonCard person={officials.head} /></div>
          <div className="absolute left-[61.79%] top-[135px] w-[15.72%] min-w-[150px]"><PersonCard person={officials.secretary} /></div>
          {officials.assistants.map((person, index) => (
            <div className="absolute top-[315px] w-[15.54%] min-w-[150px]" key={person.role} style={{ left: ["0%", "22.77%", "45.54%"][index] }}>
              <PersonCard person={person} />
            </div>
          ))}
          {officials.administration.map((person, index) => (
            <div className="absolute top-[235px] w-[15.18%] min-w-[150px]" key={person.role} style={{ left: ["45.54%", "62.05%", "78.57%"][index] }}>
              <PersonCard person={person} />
            </div>
          ))}
          {officials.hamlets.map((person, index) => (
            <div className="absolute top-[370px] w-[15.18%] min-w-[150px]" key={person.role} style={{ left: ["54.02%", "69.20%"][index] }}>
              <PersonCard person={person} />
            </div>
          ))}
          {officials.staff.map((person, index) => (
            <div className="absolute top-[495px] w-[16.07%] min-w-[150px]" key={person.name} style={{ left: ["52.23%", "68.30%"][index] }}>
              <PersonCard person={person} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfilePage() {
  return (
    <main className="page-shell">
      <div className="page-wrap">
        <div className="rounded-[26px] bg-cream px-6 py-10 text-center sm:px-10 sm:py-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-clay-dark">
            Mengenal lebih dekat <span className="mx-2 text-cocoa/45">|</span>
            Kecamatan Ngadiluwih, Kab. Kediri
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[0.98] text-cocoa sm:text-6xl">
            Profil Desa
            <br />
            <span className="italic">Ngadiluwih</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl font-display text-base leading-7 text-cocoa/75">
            Informasi lengkap visi misi desa, sejarah, peta lokasi serta jajaran
            aparatur Pemerintah di Desa Ngadiluwih, Kecamatan Ngadiluwih,
            Kabupaten Kediri.
          </p>
          <div className="mt-10 grid gap-6 text-left lg:grid-cols-[.9fr_1.1fr]">
            <article className="rounded-2xl bg-[#f2dfc2] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-cocoa">Visi desa Ngadiluwih</h2>
              <p className="mt-4 font-display text-base leading-7 text-cocoa">
                Terwujudnya Desa Ngadiluwih yang Mandiri, Sejahtera,
                Berkarakter, dan Berbasis Digitalisasi Layanan Masyarakat
                Menuju Masyarakat yang Adil dan Makmur.
              </p>
            </article>
            <article className="rounded-2xl bg-[#f2dfc2] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-cocoa">Misi desa Ngadiluwih</h2>
              <ul className="mt-4 space-y-3 font-display text-sm leading-6 text-cocoa">
                <li>Meningkatkan kualitas tata kelola pemerintahan desa yang transparan, akuntabel, dan berbasis teknologi digital.</li>
                <li>Mengembangkan potensi perekonomian warga melalui pemberdayaan UMKM lokal dan sektor pertanian produktif.</li>
                <li>Meningkatkan kualitas sarana prasarana infrastruktur umum, irigasi, dan fasilitas sosial desa.</li>
                <li>Mewujudkan masyarakat yang religius, guyub rukun, dan berdaya saing tinggi.</li>
              </ul>
            </article>
          </div>
        </div>

        <section className="mt-12 rounded-[28px] bg-cream p-6 sm:p-10">
          <h2 className="inline-block rounded-full bg-clay px-5 py-3 font-display text-lg font-bold uppercase text-cream sm:text-2xl">
            Sejarah Singkat Desa Ngadiluwih & Kondisi Geografis
          </h2>
          <div className="mt-7 grid items-center gap-6 md:grid-cols-[.8fr_1.2fr]">
            <PhotoPlaceholder className="min-h-[250px] rounded-2xl" />
            <div>
              <p className="font-display text-lg leading-[1.22] text-cocoa sm:text-2xl">
                Desa Ngadiluwih, yang terletak di Kabupaten Kediri, memiliki
                sejarah yang kaya dan berakar pada tradisi lokal. Desa ini
                dikenal sebagai wilayah pertanian yang subur, dengan masyarakat
                yang bergantung pada hasil pertanian seperti padi, jagung, dan
                sayuran. Sejak zaman kolonial, Ngadiluwih telah menjadi pusat
                aktivitas agraris, yang turut mempengaruhi pola kehidupan sosial
                dan budaya masyarakatnya.
              </p>
              <hr className="my-5 border-cocoa/35" />
              <h3 className="font-display text-lg font-bold text-cocoa">Batas Wilayah</h3>
              <p className="mt-2 text-sm leading-6 text-cocoa">
                Utara: Desa Rembang & Desa Banjarejo
                <br />
                Timur: Desa Slumbung
                <br />
                Selatan: Desa Dukuh & Sungai Brantas
                <br />
                Barat: Kecamatan Mojo
              </p>
            </div>
          </div>
        </section>
        <OrgChart />
      </div>
    </main>
  );
}

function NewsPage() {
  const [query, setQuery] = useState("");
  const visibleNews = newsItems.filter((item) =>
    `${item.title} ${item.excerpt} ${item.location} ${item.date}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <main className="page-shell">
      <div className="page-wrap">
        <PageTitle
          eyebrow="Informasi dan pengumuman"
          title={<>Berita & Pengumuman <span className="italic">Desa</span></>}
          description="Kabar terbaru seputar kegiatan dan informasi Desa Ngadiluwih."
        />
        <label className="mb-5 flex max-w-3xl items-center gap-3 rounded-full bg-cream px-6 py-4">
          <input
            aria-label="Cari berita"
            className="min-w-0 flex-1 bg-transparent text-sm text-cocoa outline-none placeholder:text-cocoa/60"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari berita desa..."
            type="search"
            value={query}
          />
          <svg aria-hidden="true" className="h-6 w-6 shrink-0 text-cocoa" viewBox="0 0 24 24" fill="none">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="2.3" />
            <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          </svg>
        </label>
        <div className="mb-7 flex flex-wrap gap-2">
          {["Semua", "Pengumuman Resmi", "Kegiatan Desa", "Pembangunan", "Kesehatan & Posyandu"].map((item, index) => (
            <button className={`rounded-full px-4 py-2.5 text-[10px] ${index === 0 ? "bg-cocoa text-cream" : "bg-cream text-cocoa"}`} key={item} type="button">{item}</button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {visibleNews.map((item) => (
            <article className="overflow-hidden rounded-[24px] bg-cream" key={item.title}>
              <PhotoPlaceholder className="min-h-[210px] rounded-none" />
              <div className="p-5">
                <p className="text-[10px] text-cocoa/60">▣ &nbsp;{item.date} &nbsp;·&nbsp; {item.location}</p>
                <h2 className="mt-3 font-display text-xl font-bold leading-6 text-cocoa">{item.title}</h2>
                <p className="mt-3 text-xs leading-5 text-cocoa/65">{item.excerpt}...</p>
                <div className="mt-5 flex items-center justify-between gap-2 text-[10px]">
                  <span>{item.readTime}</span>
                  <a className="font-bold text-cocoa" href={pages.berita}>Baca Selengkapnya <Arrow className="inline h-3 w-3" /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        {visibleNews.length === 0 && (
          <p className="mt-8 rounded-xl bg-cream p-5 text-sm text-cocoa" role="status">
            Berita tidak ditemukan.
          </p>
        )}
      </div>
    </main>
  );
}

function StatisticsPage() {
  return (
    <main className="page-shell">
      <div className="page-wrap">
        <PageTitle
          eyebrow="Data desa"
          title={<>Statistik & Demografi <span className="italic">Desa</span></>}
          description="Informasi wilayah dan demografi Desa Ngadiluwih."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard label="Penduduk" value="6.420+" detail="Jiwa terdata" />
          <MetricCard label="UMKM binaan" value="85+" detail="Siap direct Whatsapp" />
          <MetricCard label="Layanan surat" value="12+" detail="Format & prosedur cepat" />
          <MetricCard label="Dusun & RW" value="4 Dusun" detail="Wilayah Desa Ngadiluwih" />
        </div>
        <section className="mt-8 rounded-[28px] bg-cream p-5 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-cocoa">Statistik & Demografi Desa Ngadiluwih</h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
            <PhotoPlaceholder className="min-h-[300px] rounded-2xl bg-[#ead6b9]" />
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-cocoa">Sebaran Penduduk per Dusun</h3>
                {["Dusun Ngadiluwih", "Dusun Ngadiloyo", "Dusun Kandang Sapi"].map((name) => (
                  <div className="mt-3" key={name}>
                    <p className="text-sm text-cocoa">{name}</p>
                    <div className="mt-1 h-2 rounded-full bg-cocoa/10"><div className="h-full w-3/4 rounded-full bg-clay" /></div>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-cocoa">Mata Pencaharian Utama</h3>
                {["Petani dan Buruh Tani", "Pertanian", "Wiraswasta dan Pedagang"].map((name) => (
                  <div className="mt-3" key={name}>
                    <p className="text-sm text-cocoa">{name}</p>
                    <div className="mt-1 h-2 rounded-full bg-cocoa/10"><div className="h-full w-2/3 rounded-full bg-clay" /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

const suratRequirements = [
  "Fotokopi KTP Pemohon",
  "Fotokopi Kartu Keluarga (KK)",
  "Surat Pengantar RT/RW",
  "Foto tempat kegiatan usaha",
];

function SuratPage() {
  return (
    <main className="page-shell">
      <div className="page-wrap">
        <PageTitle
          eyebrow="Pelayanan administrasi"
          title={<>Panduan Persyaratan Surat <span className="italic">Desa Ngadiluwih</span></>}
          description="Ketahui kelengkapan berkas dan alur permohonan surat pengantar administrasi sebelum datang ke Balai Desa Ngadiluwih."
        />
        <label className="mb-8 flex max-w-2xl items-center gap-3 rounded-full bg-cream px-5 py-4">
          <span className="text-lg">⌕</span>
          <input aria-label="Cari jenis surat" className="flex-1 bg-transparent text-sm outline-none placeholder:text-cocoa/60" placeholder="Cari jenis surat yang diinginkan" />
        </label>
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <article className="overflow-hidden rounded-[24px] bg-cream" key={item}>
              <div className="p-6">
                <h2 className="font-display text-2xl font-bold leading-7 text-cocoa">Surat Keterangan Usaha</h2>
                <p className="mt-3 text-sm leading-5 text-cocoa/65">Untuk kepentingan perizinan usaha, atau legalitas bisnis mikro</p>
              </div>
              <div className="border-t border-cocoa/15 px-6 py-4">
                <p className="text-sm font-bold text-cocoa">Persyaratan:</p>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-sm leading-5 text-cocoa">
                  {suratRequirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
                </ol>
              </div>
            </article>
          ))}
        </div>
        <section className="mt-12 rounded-[24px] bg-clay-dark/20 p-5 sm:p-9">
          <h2 className="rounded-xl bg-cream px-4 py-3 text-center font-display text-lg font-bold uppercase tracking-[0.2em] text-cocoa sm:text-2xl">
            Langkah - Langkah Pengurusan Surat
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["1", "Pengantar RT/RW", "Minta surat keterangan/pengantar dari ketua RT & RW domisili Anda."],
              ["2", "Datang ke Balai Desa", "Bawa KTP, KK, dan berkas pendukung lainnya."],
              ["3", "Loket Balai Desa", "Serahkan ke petugas pelayanan di Balai Desa Ngadiluwih pada jam kerja."],
            ].map(([number, title, description]) => (
              <article className="rounded-2xl bg-cocoa p-5 text-center text-cream" key={number}>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-cream font-display text-3xl font-bold text-cocoa">{number}</span>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-cream/85">{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function FormField({ label, placeholder, type = "text", required = false, wide = false }) {
  return (
    <label className={wide ? "block sm:col-span-2" : "block"}>
      <span className="mb-2 block text-sm font-semibold uppercase text-cocoa">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      {type === "textarea" ? (
        <textarea className="min-h-28 w-full rounded-xl border border-cocoa/50 bg-transparent px-5 py-4 text-sm outline-none focus:border-clay" placeholder={placeholder} required={required} />
      ) : type === "select" ? (
        <select className="w-full rounded-xl border border-cocoa/50 bg-transparent px-5 py-4 text-sm text-cocoa outline-none focus:border-clay" required={required} defaultValue="">
          <option value="" disabled>{placeholder}</option>
          <option>Kuliner</option>
          <option>Pertanian & Bibit</option>
          <option>Kerajinan tangan</option>
        </select>
      ) : (
        <input className="w-full rounded-xl border border-cocoa/50 bg-transparent px-5 py-4 text-sm outline-none focus:border-clay" placeholder={placeholder} required={required} type={type} />
      )}
    </label>
  );
}

function ServiceFormPage({ aspiration = false }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="page-shell">
      <div className="page-wrap">
        <PageTitle
          eyebrow="Layanan warga"
          title={aspiration ? <>Kanal Aspirasi & Pengaduan <span className="italic">Masyarakat</span></> : <>Formulir Pendaftaran Toko UMKM <span className="italic">Desa</span></>}
          description={aspiration ? "Sampaikan aspirasi dan pengaduan masyarakat kepada Pemerintah Desa Ngadiluwih." : "Daftarkan usaha lokal desa agar dikenal dan dipasarkan melalui katalog UMKM."}
        />
        <form
          className="mx-auto max-w-4xl rounded-[28px] bg-[#f0d7b8] p-5 sm:p-10"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <h2 className="inline-block rounded-full bg-clay px-6 py-3 font-display text-xl font-bold uppercase text-cream sm:text-2xl">
            {aspiration ? "Form Pengisian Aspirasi" : "Formulir Pendaftaran Toko UMKM Desa"}
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <FormField label="Nama Pemilik" placeholder="Nama lengkap sesuai KTP" required wide />
            <FormField label="NIK Pemilik" placeholder="16 digit NIK" required wide />
            {aspiration ? (
              <>
                <FormField label="Nama Usaha" placeholder="Nama dusun" required />
                <FormField label="Kategori Produk" placeholder="Pilih kategori" type="select" required />
                <FormField label="Isi Aspirasi / Laporan" placeholder="Nama dusun" required />
                <FormField label="Nomer Kontak / WhatsApp" placeholder="08XXXXXXXXXXX" required type="tel" />
                <FormField label="Alamat Lengkap Usaha" placeholder="Contoh: Jl. Mayang RT 02 RW 03" required wide />
                <FormField label="Deskripsi" placeholder="Tuliskan keterangan secara lengkap" required type="textarea" wide />
              </>
            ) : (
              <>
                <FormField label="Nama Usaha" placeholder="Nama usaha" required />
                <FormField label="Kategori Produk" placeholder="Pilih kategori" type="select" required />
                <FormField label="Nama Dusun" placeholder="Nama dusun" required />
                <FormField label="Nomer Kontak / WhatsApp" placeholder="08XXXXXXXXXXX" required type="tel" />
                <FormField label="Alamat Lengkap Usaha" placeholder="Contoh: Jl. Mayang RT 02 RW 03" required wide />
                <FormField label="Deskripsi Produk" placeholder="Tuliskan informasi produk" required type="textarea" wide />
              </>
            )}
          </div>
          <button className="mt-6 w-full rounded-xl bg-cocoa px-6 py-4 text-sm font-bold text-cream transition hover:bg-clay-dark" type="submit">
            {aspiration ? "Kirim Aspirasi" : "Daftarkan UMKM"}
          </button>
          {submitted && (
            <p className="mt-4 rounded-xl border border-cocoa/20 bg-cream p-4 text-sm text-cocoa" role="status">
              Terima kasih, formulir Anda telah tercatat.
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

function Footer() {
  return (
    <footer className="bg-cream">
      <div className="page-wrap grid gap-8 py-10 md:grid-cols-[1.1fr_.9fr_1fr]">
        <div>
          <a href={pages.beranda} className="font-display text-2xl font-bold text-cocoa">PojokNgadiluwih</a>
          <p className="mt-3 max-w-sm text-xs leading-5 text-cocoa/65">
            Portal resmi pelayanan dan informasi Desa Ngadiluwih, Kecamatan
            Ngadiluwih, Kabupaten Kediri, Provinsi Jawa Timur.
          </p>
          <span className="mt-4 inline-flex rounded-full border border-cocoa/30 px-3 py-2 text-[9px] text-cocoa">◉ &nbsp; Website Resmi Terverifikasi Pemerintah Desa</span>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-cocoa">Tautan Cepat Warga</h2>
          <div className="mt-3 grid gap-2 text-xs text-cocoa/70">
            <a href={pages.profil}>Profil Desa</a>
            <a href={pages.berita}>Berita & Pengumuman</a>
            <a href={pages.umkm}>UMKM & Potensi</a>
            <a href={pages.surat}>Panduan Surat</a>
            <a href={pages.aspirasi}>Aspirasi</a>
          </div>
        </div>
        <div>
          <h2 className="font-display text-sm font-bold text-cocoa">Kontak Balai Desa</h2>
          <p className="mt-3 text-xs leading-6 text-cocoa/70">
            ⌖ &nbsp;Jl. Raya Ngadiluwih No. 12, Kec. Ngadiluwih, Kab. Kediri, Jawa Timur 64171
            <br />
            ◷ &nbsp;Senin - Jumat: 08.00 - 15.00 WIB
            <br />
            ☎ &nbsp;(0354) 741-209 / WhatsApp Layanan Desa
          </p>
        </div>
      </div>
      <div className="page-wrap flex flex-wrap justify-between gap-2 border-t border-cocoa/15 py-4 text-[9px] text-cocoa/60">
        <span>© 2026 Pemerintah Desa Ngadiluwih. Menghubungkan Warga, Memajukan Desa bersama Harmoni Kediri.</span>
        <span>Kebijakan Privasi &nbsp; • &nbsp; Panduan Warga &nbsp; • &nbsp; Sistem Aduan</span>
      </div>
    </footer>
  );
}

function ChatButton() {
  const [open, setOpen] = useState(false);
  const popularQuestions = [
    "Nomor darurat desa",
    "Cara urus surat domisili?",
    "Jam Pelayanan balai desa",
    "Syarat bantuan UMKM",
  ];

  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("open-ai-chat", openChat);
    return () => window.removeEventListener("open-ai-chat", openChat);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <section aria-label="Fitur cerdas AI" className="mb-3 w-[min(340px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-cocoa/10 bg-cream shadow-[0_12px_35px_rgba(82,25,8,.22)]">
          <div className="bg-cocoa px-5 py-4 text-cream">
            <p className="font-display text-lg font-bold">Fitur Cerdas AI</p>
            <p className="mt-1 font-display text-base font-bold leading-5 text-cream">
              Butuh Bantuan Administrasi & Informasi Cepat?
            </p>
            <p className="mt-2 text-xs leading-5 text-cream/85">
              Asisten AI PojokNgadiluwih siap menjawab pertanyaan Anda seputar
              syarat dokumen, jam buka kantor balai desa, hingga info produk
              UMKM warga selama 24 jam nonstop.
            </p>
          </div>
          <div className="p-4">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-wide text-cocoa">Pertanyaan populer warga</p>
            <div className="grid gap-2">
              {popularQuestions.map((question) => (
                <button className="rounded-xl border border-cocoa/15 px-3 py-2.5 text-left text-[10px] leading-4 text-cocoa hover:bg-cream-deep" key={question} type="button">
                  {question}
                </button>
              ))}
            </div>
            <button
              className="mt-4 w-full rounded-full bg-cocoa px-4 py-3 text-xs font-semibold text-cream transition hover:bg-clay-dark"
              onClick={() => setOpen(false)}
              type="button"
            >
              Mulai Percakapan dengan AI
            </button>
            <p className="mt-3 flex items-center justify-center gap-2 text-[10px] text-cocoa/65">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Aktif 24 Jam Siap Melayani
            </p>
          </div>
        </section>
      )}
      <button
        aria-expanded={open}
        aria-label={open ? "Tutup asisten AI" : "Buka asisten AI"}
        className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-cocoa text-cream shadow-[0_8px_24px_rgba(82,25,8,0.28)] transition hover:scale-105 hover:bg-clay-dark"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" className="h-6 w-6">
          <path
            d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-2.5 1.5V11.5A7.5 7.5 0 0 1 11 4h1.5a7.5 7.5 0 0 1 7.5 7.5Z"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
          <path d="M8 11.5h8M8 15h5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
        </svg>
      </button>
    </div>
  );
}

function resolvePage(hash) {
  const route = hash.replace(/^#\/?/, "");
  if (route === "profil") return "profil";
  if (route === "berita") return "berita";
  if (route === "umkm") return "umkm";
  if (route === "statistik") return "statistik";
  if (route === "surat") return "surat";
  if (route === "daftar-umkm") return "daftar";
  if (route === "aspirasi") return "aspirasi";
  return "beranda";
}

export default function App() {
  const [page, setPage] = useState(() => resolvePage(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      setPage(resolvePage(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const titles = {
      beranda: "Beranda",
      profil: "Profil Desa",
      berita: "Berita & Pengumuman",
      umkm: "Katalog UMKM",
      statistik: "Statistik & Demografi",
      surat: "Panduan Surat",
      daftar: "Daftar UMKM",
      aspirasi: "Aspirasi",
    };
    document.title = `${titles[page]} — Desa Ngadiluwih`;
  }, [page]);

  let content;
  switch (page) {
    case "profil":
      content = <ProfilePage />;
      break;
    case "berita":
      content = <NewsPage />;
      break;
    case "umkm":
      content = <CatalogPage />;
      break;
    case "statistik":
      content = <StatisticsPage />;
      break;
    case "surat":
      content = <SuratPage />;
      break;
    case "daftar":
      content = <ServiceFormPage />;
      break;
    case "aspirasi":
      content = <ServiceFormPage aspiration />;
      break;
    default:
      content = <HomePage />;
  }

  return (
    <>
      <Header />
      <div className="pt-[84px]">{content}</div>
      <Footer />
      <ChatButton />
    </>
  );
}
