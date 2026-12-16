/**
 * Data kurasi untuk halaman /ratecard/ (unlisted / noindex).
 *
 * Cara mengubah:
 *   - Ubah harga, deskripsi, atau paket bundle langsung di objek di bawah ini.
 *   - Statistik YouTube TIDAK disimpan di sini; diambil otomatis dari
 *     `src/_data/youtube.json` (sumber yang sama dengan /kerjasama/).
 *   - Untuk menampilkan statistik Instagram, isi array `instagram.stats` dengan
 *     objek `{ figure, label, note }` (mis. `{ figure: "6.500+", label: "pengikut" }`).
 *     Jika dibiarkan kosong `[]`, blok statistik Instagram tidak dirender.
 */

export default {
  title: "Rate Card — Riza Fahmi",
  description:
    "Daftar harga dan paket kerjasama sponsorship YouTube, Instagram, dan lintas kanal bersama Riza Fahmi.",
  updatedLabel: "Desember 2026",
  contact: {
    email: "rizafahmi@gmail.com",
    mailto:
      "mailto:rizafahmi@gmail.com?subject=Rate%20Card%20%2F%20Sponsorship&body=Halo%20Riza%2C%0A%0ASaya%20%5BNama%5D%20dari%20%5BBrand%5D.%0A%0APaket%20yang%20diminati%3A%20%5Bnama%20paket%20%2F%20format%5D%0AObjective%3A%20%5Bawareness%2Flead%20gen%2Fhiring%5D%0ATimeline%3A%20%5Btanggal%5D%0ACatatan%3A%20%5Bopsional%5D%0A%0ATerima%20kasih",
    phoneDisplay: "+62 812 823 1512",
    whatsappUrl:
      "https://wa.me/628128231512?text=Halo%20Riza%2C%20saya%20tertarik%20diskusi%20kerjasama%20sponsorship%20setelah%20melihat%20rate%20card%20di%20rizafahmi.com%2Fratecard.",
  },
  instagram: {
    handle: "@rizafahmi",
    url: "https://instagram.com/rizafahmi",
    // Angka profil publik per Desember 2026; tambahkan metrik Insights
    // (mis. tayangan / interaksi 90 hari terakhir) jika ingin ditampilkan.
    stats: [
      { figure: "6.773", label: "pengikut", note: "per Desember 2026" },
      { figure: "815", label: "kiriman", note: "total unggahan publik" },
    ],
  },
  bundles: [
    {
      name: "Paket Full Livestream",
      badge: "Hemat Rp 1.000.000",
      price: 4000000,
      unit: "per sesi",
      regularPrice: 5000000,
      summary:
        "Pre-stream (30s) + Placement logo selama sesi + Shoutout dinarasikan dalam 1 sesi livestream.",
      fit: "Cocok untuk awareness cepat, peluncuran fitur, promo acara, dan hiring.",
    },
    {
      name: "Sponsor Ngobrolin WEB",
      badge: "Hemat Rp 4.000.000",
      price: 14000000,
      unit: "per 4 episode",
      regularPrice: 18000000,
      summary: "Paket Full Livestream × 4 episode Ngobrolin WEB + 1× Amplifier di X & LinkedIn.",
      fit: "Cocok untuk brand awareness berkelanjutan dan rekrutmen developer.",
    },
    {
      name: "Paket Short-Form Lintas Kanal",
      badge: "Hemat Rp 2.500.000",
      price: 6000000,
      unit: "per paket",
      regularPrice: 8500000,
      summary:
        "1 YouTube Short + 1 Instagram Reels (1 produksi, 2 kanal) + 1 Instagram Story dengan link.",
      fit: "Cocok untuk jangkauan maksimal konten pendek di dua platform sekaligus.",
    },
    {
      name: "Paket Product Launch",
      badge: "Hemat Rp 2.500.000",
      price: 14000000,
      unit: "per kampanye",
      regularPrice: 16500000,
      summary:
        "1 Recorded Video YouTube + 1 Short/Reels cutdown + Community Post + Amplifier di X & LinkedIn.",
      fit: "Cocok untuk peluncuran produk, DevTools, cloud platform, dan tutorial mendalam.",
    },
  ],
  channels: [
    {
      id: "youtube",
      name: "YouTube",
      handle: "youtube.com/rizafahmi",
      url: "https://www.youtube.com/@RizaFahmi",
      description:
        "Konten pemrograman untuk developer Indonesia — AI dan agentic coding, Elixir, arsitektur, cloud, dan pengembangan web.",
      items: [
        {
          name: "Recorded Video",
          price: 10000000,
          unit: "per video",
          producer: "Materi oleh kreator",
          details:
            "Video dedikasi dengan topik dari klien. Cocok untuk demo produk, tutorial, dan review mendalam.",
        },
        {
          name: "YouTube Shorts",
          price: 3500000,
          unit: "per video",
          producer: "Materi oleh kreator",
          details:
            "Video pendek vertikal (≤60 detik), format paling aktif di kanal. Cocok untuk highlight fitur atau tips cepat.",
        },
        {
          name: "Shoutout Ads",
          price: 2500000,
          unit: "per sesi",
          producer: "Materi oleh klien",
          details:
            "Pesan sponsor dibacakan dan dinarasikan langsung saat livestream + tautan di deskripsi/pinned chat.",
        },
        {
          name: "Placement Ads",
          price: 1500000,
          unit: "per sesi",
          producer: "Materi oleh klien",
          details:
            "Logo atau banner sponsor tampil di layar selama sesi livestream berlangsung. Cocok untuk brand awareness.",
        },
        {
          name: "Pre-stream Sponsorship",
          price: 1000000,
          unit: "per sesi",
          producer: "Materi oleh klien",
          details:
            "Video berdurasi 30 detik yang diputar sebelum sesi livestream dimulai. Cocok untuk produk, acara, dan hiring.",
        },
        {
          name: "Community Post",
          price: 1000000,
          unit: "per post",
          producer: "Materi oleh kreator",
          details:
            "Unggahan teks/gambar di tab Komunitas YouTube untuk pengumuman acara, promo, atau lowongan kerja.",
        },
      ],
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "instagram.com/rizafahmi",
      url: "https://instagram.com/rizafahmi",
      description:
        "Informasi dan inspirasi pemrograman dalam format visual dan video singkat untuk developer dan penggiat teknologi.",
      items: [
        {
          name: "Reels",
          price: 3500000,
          unit: "per reels",
          producer: "Materi oleh kreator",
          details:
            "Video vertikal ~1 menit. Cocok untuk promosi produk, acara, branding, atau penjelasan konsep singkat.",
        },
        {
          name: "Feed & Carousel",
          price: 2500000,
          unit: "per feed",
          producer: "Materi oleh kreator",
          details:
            "Foto tunggal atau carousel microblog/infografis di Instagram feed. Cocok untuk edukasi produk dan branding.",
        },
        {
          name: "Story",
          price: 1500000,
          unit: "per story",
          producer: "Materi oleh kreator",
          details:
            "1–3 frame foto atau video singkat lengkap dengan link sticker. Cocok untuk reminder acara dan promo cepat.",
        },
      ],
    },
    {
      id: "amplifier",
      name: "Amplifier (X & LinkedIn)",
      handle: "@rizafahmi22 · linkedin.com/in/rizafahmi",
      url: "https://www.linkedin.com/in/rizafahmi/",
      description:
        "Distribusi tambahan di X dan LinkedIn untuk menjangkau komunitas engineer, tech lead, dan decision maker.",
      items: [
        {
          name: "Amplifier X & LinkedIn",
          price: 2000000,
          unit: "per paket",
          producer: "Materi oleh kreator",
          details:
            "1 utas/post di X dan 1 post di LinkedIn. Bisa diambil satuan atau sebagai add-on kampanye YouTube/Instagram.",
        },
      ],
    },
  ],
  brands: [
    "AWS Indonesia",
    "BenQ Indonesia",
    "Meta / Facebook",
    "Google Indonesia",
    "Domainesia",
    "Niagahoster",
    "Feedloop",
    "DeepTech",
  ],
  notes: [
    "Semua harga berstatus mulai dari (starting rate) dan dapat disesuaikan mengikuti ruang lingkup, objektif, timeline, dan kebutuhan deliverables.",
    "Tersedia skema kerja sama kustom (seri episode, workshop/webinar, atau kampanye multi-bulan) berdasarkan brief.",
  ],
};
