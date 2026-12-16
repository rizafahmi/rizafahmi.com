/**
 * Data kurasi untuk halaman /ratecard/ (unlisted / noindex).
 *
 * Struktur halaman, sengaja dibuat sedikit pilihan supaya sponsor cepat memilih:
 *   1. `packages`: 4 paket berdasarkan objektif (grid 2×2 di layar & cetak).
 *      Satu diberi `featured: true` (badge "Paling populer"); cukup satu saja.
 *   2. `items`: harga satuan, maksimal ±4 baris. Format kecil (Story, Community
 *      Post, slot livestream satuan) TIDAK dijual satuan; mereka bonus/isi paket.
 *   3. `extras`: biaya tambahan dalam persen dari nilai kerjasama.
 *
 * Cara mengubah:
 *   - Statistik YouTube TIDAK disimpan di sini; diambil otomatis dari
 *     `src/_data/youtube.json` (sumber yang sama dengan /kerjasama/).
 *   - Statistik kanal lain ada di `audiences`. Kanal dengan `stats: []` tidak dirender.
 *
 * Aturan harga (dijaga oleh test/ratecard-page.test.js):
 *   - `components` paket hanya boleh berisi nama dari `items`; `regularPrice`
 *     harus sama dengan jumlah harganya. Badge "Hemat Rp X" dihitung otomatis
 *     di template dari `regularPrice - price`, jadi jangan ditulis manual.
 *   - Paket tanpa `components` (mis. Livestream) tidak punya harga coret.
 *   - Halaman ini menampilkan median views per format tepat di atas harga, jadi
 *     sponsor bisa menghitung biaya per 1.000 views sendiri. Kalau median naik
 *     signifikan (mis. Shorts > 1.000), itu alasan menaikkan harga, bukan sebaliknya.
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
  audiences: [
    {
      name: "Instagram",
      links: [{ label: "@rizafahmi", url: "https://instagram.com/rizafahmi" }],
      // Angka profil publik per Desember 2026.
      stats: [
        { figure: "6.773", label: "pengikut", note: "per Desember 2026" },
        { figure: "815", label: "kiriman", note: "total unggahan publik" },
      ],
    },
    {
      name: "X & LinkedIn",
      links: [
        { label: "@rizafahmi22", url: "https://x.com/rizafahmi22" },
        { label: "in/rizafahmi", url: "https://www.linkedin.com/in/rizafahmi/" },
      ],
      // Desember 2026: median ~360 impressions/post LinkedIn (8 post terakhir) dan
      // ~400 views/post X (4 post terakhir) → ±750 impressions per Amplifier.
      // Naikkan harga Amplifier kalau median gabungan konsisten > 1.500.
      stats: [
        { figure: "11.187", label: "pengikut LinkedIn", note: "engineer, tech lead, founder" },
        { figure: "7.006", label: "pengikut X", note: "per Desember 2026" },
      ],
    },
  ],
  packages: [
    {
      name: "Sponsor Mention & Livestream",
      goal: "Awareness cepat, promo acara, hiring",
      price: 2750000,
      unit: "per sesi / video",
      includes: [
        "Mention/shoutout 30–60 detik dibacakan langsung (di livestream atau video rekaman)",
        "Tautan di deskripsi dan pinned comment/chat",
        "Khusus livestream: video pre-stream 30 detik (materi klien) + logo/banner di layar sepanjang sesi",
      ],
    },
    {
      name: "Short-Form Lintas Kanal",
      goal: "Jangkauan maksimal konten pendek",
      featured: true,
      price: 3500000,
      unit: "per paket",
      components: ["Short video", "Short video"],
      regularPrice: 4000000,
      includes: [
        "1 video pendek vertikal, tayang di YouTube Shorts dan Instagram Reels",
        "Bonus: 1 Instagram Story dengan link sticker",
      ],
    },
    {
      name: "Product Launch",
      goal: "Peluncuran produk, DevTools, cloud platform",
      price: 9000000,
      unit: "per kampanye",
      components: ["Recorded Video", "Short video", "Amplifier X & LinkedIn"],
      regularPrice: 10500000,
      includes: [
        "1 video YouTube dedikasi (demo, tutorial, atau review mendalam)",
        "1 cutdown pendek untuk Shorts/Reels",
        "Amplifier: 1 utas X + 1 post LinkedIn",
        "Bonus: Community Post di YouTube",
      ],
    },
    {
      name: "Sponsor Ngobrolin WEB",
      goal: "Kehadiran rutin 1 bulan & rekrutmen developer",
      price: 10500000,
      unit: "per 4 episode",
      // 4 × Sponsor Mention & Livestream (2,75jt) + Amplifier X & LinkedIn (1jt)
      regularPrice: 12000000,
      includes: [
        "Paket Sponsor Mention & Livestream × 4 episode Ngobrolin WEB",
        "1× Amplifier di X & LinkedIn (1 utas X + 1 post LinkedIn)",
        "Tautan di deskripsi dan pinned chat di setiap episode",
      ],
    },
  ],
  items: [
    {
      name: "Recorded Video",
      channel: "YouTube",
      price: 7500000,
      unit: "per video",
      details:
        "Video dedikasi dengan topik dari klien, materi disusun kreator. Cocok untuk demo produk, tutorial, dan review mendalam.",
    },
    {
      name: "Short video",
      channel: "YouTube Shorts atau Instagram Reels",
      price: 2000000,
      unit: "per video, 1 kanal",
      details:
        "Video vertikal ≤60 detik, materi disusun kreator. Format paling aktif di kanal. Ingin tayang di dua kanal? Ambil paket Short-Form.",
    },
    {
      name: "Feed & Carousel",
      channel: "Instagram",
      price: 1500000,
      unit: "per post",
      details: "Foto tunggal atau carousel infografis. Cocok untuk edukasi produk dan branding.",
    },
    {
      name: "Amplifier X & LinkedIn",
      channel: "X + LinkedIn",
      price: 1000000,
      unit: "per paket",
      details:
        "1 utas di X dan 1 post di LinkedIn. Bisa satuan atau add-on kampanye YouTube/Instagram.",
    },
  ],
  extras: [
    {
      name: "Hak pakai iklan (whitelisting)",
      surcharge: "+30–50%",
      details:
        "Konten boleh dipakai sebagai iklan berbayar di akun brand. Persentase tergantung durasi dan kanal iklan.",
    },
    {
      name: "Eksklusivitas kategori",
      surcharge: "+25%",
      details: "Tidak menerima sponsor dari kompetitor langsung selama 30 hari setelah tayang.",
    },
    {
      name: "Pengerjaan kilat",
      surcharge: "+25%",
      details: "Tayang kurang dari 7 hari sejak brief disetujui.",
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
    "Semua format YouTube (mention 30–60 detik, Shorts, maupun video khusus) sudah termasuk tautan di deskripsi dan/atau pinned comment — tautan deskripsi tidak dijual terpisah.",
    "Semua harga berstatus mulai dari (starting rate) dan dapat disesuaikan mengikuti ruang lingkup, objektif, timeline, dan kebutuhan deliverables.",
    "Tersedia skema kerja sama kustom (seri episode, workshop/webinar, atau kampanye multi-bulan) berdasarkan brief.",
  ],
};
