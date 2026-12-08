/* =========================================================================
   LYNK · FILE KONFIGURASI
   Cukup edit file ini untuk mengganti isi halaman. Tidak perlu sentuh
   file lain (index.html / styles.css / app.js).
   ========================================================================= */

window.LYNK = {
  // Warna aksen: "ocean" | "sunset" | "forest" | "grape" | "rose"
  // Tips: coba langsung di browser tanpa edit → index.html?theme=grape
  theme: "ocean",

  // Mode awal: "light" | "dark" | "auto" (ikut setting HP/laptop pengunjung)
  // Pengunjung tetap bisa ganti lewat tombol bulan/matahari di banner.
  mode: "light",

  profile: {
    name: "Fadli Kurniawan",
    verified: true,
    role: "Web Developer & Creator",
    location: "Indonesia",
    // Teks di antara *bintang* jadi huruf miring (serif) berwarna aksen
    bio: "Saya membangun website & produk digital. Semua link penting saya ada di *satu tempat* ini.",
    // Simpan foto di folder assets/ lalu isi path-nya, mis. "assets/foto.jpg"
    // Kosongkan ("") → otomatis tampil inisial nama.
    photo: "",
  },

  cover: {
    status: "Open for projects", // teks chip di banner, kosongkan "" untuk menyembunyikan
    online: true,                // true = titik hijau berdenyut di chip
    image: "",                   // opsional: gambar latar banner, mis. "assets/cover.jpg"
  },

  /* Ikon bulat di bawah bio.
     Ikon yang tersedia (dipakai juga untuk link di bawah):
       instagram, tiktok, youtube, whatsapp, telegram, linkedin, github, x,
       threads, facebook, spotify, mail, phone, globe, link, briefcase, code,
       shop, file, book, calendar, sparkles, rocket, play, download, heart,
       star, pin                                                              */
  socials: [
    { icon: "instagram", label: "Instagram", url: "https://instagram.com/username" },
    { icon: "tiktok",    label: "TikTok",    url: "https://tiktok.com/@username" },
    { icon: "linkedin",  label: "LinkedIn",  url: "https://linkedin.com/in/username" },
    { icon: "github",    label: "GitHub",    url: "https://github.com/username" },
    { icon: "whatsapp",  label: "WhatsApp",  url: "https://wa.me/628xxxxxxxxxx" },
  ],

  /* Daftar link, dikelompokkan per section.
     Field tiap link:
       title     (wajib)  judul tebal
       url       (wajib)  https://..., mailto:..., atau tel:...
       subtitle  (opsi)   teks kecil di bawah judul
       icon      (opsi)   nama ikon dari daftar di atas
       tone      (opsi)   warna kotak ikon: "accent", "dark", nama brand
                          (instagram, youtube, whatsapp, ...) atau hex "#FF8800".
                          Default: warna brand kalau ikonnya brand, selain itu warna aksen.
       featured  (opsi)   true = kartu besar berwarna dengan efek kilau
       badge     (opsi)   label kecil di samping judul, mis. "BARU"
       pill      (opsi)   label di bawah subtitle, mis. "Gratis"
       price     (opsi)   { old: "Rp199rb", now: "Rp99rb" } → harga coret
  */
  sections: [
    {
      title: "", // kosong = tanpa judul section
      links: [
        {
          featured: true,
          icon: "sparkles",
          title: "Produk Unggulan",
          subtitle: "Tulis deskripsi singkat penawaran utama kamu",
          badge: "BARU",
          price: { old: "Rp199rb", now: "Rp99rb" },
          url: "https://example.com",
        },
      ],
    },
    {
      title: "Proyek & Karya",
      links: [
        { icon: "globe",     title: "Jadi Kreatif Indonesia", subtitle: "jadikreatif.site", url: "https://jadikreatif.site" },
        { icon: "briefcase", title: "Portofolio",             subtitle: "Kumpulan project web yang pernah saya buat", url: "https://example.com" },
      ],
    },
    {
      title: "Konten",
      links: [
        { icon: "youtube", title: "Channel YouTube",            subtitle: "Tutorial & behind the scenes", url: "https://youtube.com/@username" },
        { icon: "file",    title: "Template & Resource Gratis", subtitle: "Langsung download", pill: "Gratis", url: "https://example.com" },
      ],
    },
    {
      title: "Kontak",
      links: [
        { icon: "whatsapp", title: "Ngobrol via WhatsApp", subtitle: "Konsultasi & tanya-tanya project", url: "https://wa.me/628xxxxxxxxxx" },
        { icon: "mail",     title: "Kirim Email",          subtitle: "Untuk kerja sama & partnership",  url: "mailto:email@domain.com" },
      ],
    },
  ],

  // Baris-baris footer. {year} otomatis diganti tahun sekarang.
  footer: ["© {year} Fadli Kurniawan", "Dibuat dengan ♥ di Indonesia"],

  // Opsional: URL resmi halaman ini untuk tombol share. Kosong = URL saat ini.
  shareUrl: "",
};
