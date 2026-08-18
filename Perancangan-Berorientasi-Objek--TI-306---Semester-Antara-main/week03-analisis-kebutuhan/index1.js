// Minggu 3 — Dari Analisis Kebutuhan ke Skeleton Class
// Lihat requirements.md untuk daftar kebutuhan & user story lengkap.
//
// Di tahap ini kita BELUM mengimplementasikan logika — tujuannya adalah
// menerjemahkan entitas yang teridentifikasi dari kebutuhan menjadi
// "kerangka" class (constructor + nama method saja). Implementasi penuh
// menyusul di Minggu 4-7 seiring pemodelan UML.
//
// UPDATE: entitas Reservasi dan Denda ditambahkan karena kebutuhan
// fungsional #7 (reservasi buku) dan #9 (denda keterlambatan) tidak bisa
// ditangani cukup oleh 4 entitas awal (Buku, Anggota, Peminjaman, Pustakawan).

class Buku {
  constructor(isbn, judul, penulis, jumlahEksemplar) {
    this.isbn = isbn;
    this.judul = judul;
    this.penulis = penulis;
    this.jumlahEksemplar = jumlahEksemplar;
  }
}

class Anggota {
  constructor(id, nama, email) {
    this.id = id;
    this.nama = nama;
    this.email = email;
  }

  // TODO (Minggu 4): implementasikan setelah Use Case Diagram selesai
  cariBuku(kataKunci) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): kebutuhan #6 — perpanjang masa peminjaman
  perpanjangPeminjaman(peminjaman) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): kebutuhan #7 — reservasi buku yang sedang dipinjam
  reservasiBuku(buku) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): kebutuhan #8 — lihat riwayat peminjaman sendiri
  lihatRiwayatPeminjaman() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

class Peminjaman {
  constructor(buku, anggota, tanggalPinjam) {
    this.buku = buku;
    this.anggota = anggota;
    this.tanggalPinjam = tanggalPinjam;
    this.status = "PENGAJUAN"; // akan menjadi state machine di Minggu 10
  }

  // TODO (Minggu 4): kebutuhan #9 — hitung denda otomatis saat pengembalian
  hitungDenda(tanggalKembaliAktual) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

class Pustakawan {
  constructor(id, nama) {
    this.id = id;
    this.nama = nama;
  }

  // TODO (Minggu 4): implementasikan setelah Use Case Diagram selesai
  tambahBuku(dataBuku) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): kebutuhan #10 — hapus/nonaktifkan data buku
  hapusBuku(isbn) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): kebutuhan #11 — laporan buku terpopuler
  lihatLaporanBukuTerpopuler(periode) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): pustakawan menindaklanjuti peminjaman jatuh tempo
  lihatPeminjamanJatuhTempo() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): laporan aktivitas peminjaman & pengembalian
  lihatLaporanPeminjamanPengembalian(periode) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): cetak label barcode untuk buku fisik
  cetakBarcodeBuku(buku) {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

// ENTITAS BARU — hasil dari kebutuhan fungsional tambahan (lihat requirements.md)

class Reservasi {
  constructor(id, buku, anggota, tanggalReservasi) {
    this.id = id;
    this.buku = buku;
    this.anggota = anggota;
    this.tanggalReservasi = tanggalReservasi;
    this.status = "MENUNGGU"; // MENUNGGU | SIAP_DIAMBIL | DIBATALKAN
  }

  // TODO (Minggu 4): batalkan reservasi
  batalkanReservasi() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

class Denda {
  constructor(id, peminjaman, jumlahHariTerlambat, nominal) {
    this.id = id;
    this.peminjaman = peminjaman;
    this.jumlahHariTerlambat = jumlahHariTerlambat;
    this.nominal = nominal;
    this.statusPembayaran = "BELUM_LUNAS"; // BELUM_LUNAS | LUNAS
  }

  // TODO (Minggu 4): tandai denda sudah dibayar
  bayarDenda() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

class Notifikasi {
  constructor(id, anggota, pesan, tanggalKirim) {
    this.id = id;
    this.anggota = anggota;
    this.pesan = pesan;
    this.tanggalKirim = tanggalKirim;
    this.status = "BELUM_DIBACA"; // BELUM_DIBACA | SUDAH_DIBACA
  }

  // TODO (Minggu 4): kirim notifikasi (mis. reminder jatuh tempo, buku reservasi siap diambil)
  kirimNotifikasi() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }

  // TODO (Minggu 4): tandai notifikasi sudah dibaca
  tandaiSudahDibaca() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

class Laporan {
  constructor(id, jenisLaporan, periodeMulai, periodeSelesai) {
    this.id = id;
    this.jenisLaporan = jenisLaporan; // mis. "PEMINJAMAN", "PENGEMBALIAN"
    this.periodeMulai = periodeMulai;
    this.periodeSelesai = periodeSelesai;
  }

  // TODO (Minggu 4): hasilkan isi laporan berdasarkan data peminjaman/pengembalian
  generateLaporan() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

class Barcode {
  constructor(id, buku, kodeBarcode) {
    this.id = id;
    this.buku = buku;
    this.kodeBarcode = kodeBarcode;
  }

  // TODO (Minggu 4): hasilkan file/label barcode siap cetak untuk buku fisik
  cetak() {
    throw new Error("Belum diimplementasikan — lihat Minggu 4");
  }
}

console.log("Skeleton class hasil analisis kebutuhan berhasil dimuat:");
console.log("- Buku, Anggota, Peminjaman, Pustakawan, Reservasi, Denda, Notifikasi, Laporan, Barcode");
console.log("\nCoba jalankan salah satu method yang belum diimplementasikan:");
try {
  const anggota = new Anggota(1, "Rani", "rani@kampus.ac.id");
  anggota.cariBuku("Clean Code");
} catch (err) {
  console.log(`-> ${err.message}`);
}

console.log("\n=== TUGAS LATIHAN ===");
console.log("1. Baca requirements.md, lengkapi kebutuhan & user story sesuai instruksi.");
console.log("2. Jika kebutuhan tambahanmu butuh entitas baru, tambahkan skeleton class-nya di sini.");
