/* ==========================================================================
   KONFIGURASI POPUP MERCHANDISE / KOLABORASI BRAND — AMANLAHLEK
   ==========================================================================
   CARA GANTI BRAND KOLABORASI (Cukup edit file ini, TIDAK PERLU edit index.html):
   1. Upload gambar poster baru ke folder GitHub (misal timpa "collab-merch.jpg"
      atau pakai nama file baru lalu ubah nilai "gambar" di bawah).
   2. Ubah "idKampanye" (misal "brandbaru-2026") agar popup otomatis muncul lagi
      di HP pelanggan yang sebelumnya sudah menutup promo lama.
   3. Edit "namaBrand", "judul", "subjudul", "harga", dan tombol di bawah.
   4. Jika sedang TIDAK ada kolaborasi, cukup ubah "aktif: true" menjadi "aktif: false".
   ========================================================================== */

window.AMANLAHLEK_COLLAB_POPUP = {
  aktif: true,
  idKampanye: "sumee-lighter-case-2026",
  badge: "OFFICIAL MERCH COLLAB",
  namaBrand: "AmanLahLek \u00D7 SUMEE",
  judul: "Lighter Case Edition",
  subjudul: "Simple \u2022 Stylish \u2022 Custom \u2014 Stok Terbatas!",
  harga: "",
  gambar: "./collab-merch.jpg",
  gambarFallback: "https://newsistim.github.io/kasir-angkringan-AmanLahLek/collab-merch.jpg",
  teksTombolUtama: "Tanya / Pesan di Kasir",
  teksTombolTutup: "Lihat Menu Dulu",
  aksiTombol: "chat",
  urlTujuan: "",
  pesanOtomatisChat: "Halo kak, saya tertarik sama Merchandise AmanLahLek x SUMEE Lighter Case. Stoknya masih ada?",
  tundaMunculDetik: 1.6,
  tampilkanSekaliPerHari: true,
  tampilkanBarPromo: true
};
