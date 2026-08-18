// Minggu 5 — Dari Activity Diagram ke Kode
// Setiap decision node pada diagram diterjemahkan menjadi guard/percabangan.

class Buku {
    constructor(isbn, judul, eksemplarTersedia) {
    this.isbn = isbn;
    this.judul = judul;
    this.eksemplarTersedia = eksemplarTersedia;
    }
}

class Anggota {
    constructor(id, nama, tunggakan = 0, peminjamanAktif = 0) {
    this.id = id;
    this.nama = nama;
    this.tunggakan = tunggakan;
    this.peminjamanAktif = peminjamanAktif;
    }
}

function prosesPeminjaman(buku, anggota) {
    console.log(`[MULAI] ${anggota.nama} mengajukan "${buku.judul}"`);

    console.log("[CEK] Buku tersedia?");
    if (buku.eksemplarTersedia <= 0) {
    console.log("[TOLAK] Stok buku habis.\n");
    return { berhasil: false, alasan: "STOK_HABIS" };
    }

    console.log("[CEK] Anggota memiliki tunggakan?");
    if (anggota.tunggakan > 0) {
    console.log(`[TOLAK] Tunggakan Rp${anggota.tunggakan}.\n`);
    return { berhasil: false, alasan: "ADA_TUNGGAKAN" };
    }

    console.log("[CEK] Peminjaman aktif sudah 3 atau lebih?");
    if (anggota.peminjamanAktif >= 3) {
    console.log("[TOLAK] Batas peminjaman aktif tercapai.\n");
    return { berhasil: false, alasan: "BATAS_PINJAM" };
    }

    buku.eksemplarTersedia -= 1;
    anggota.peminjamanAktif += 1;
    const catatan = {
    isbn: buku.isbn,
    idAnggota: anggota.id,
    status: "DIPINJAM",
    };
    console.log("[AKSI] Buat catatan peminjaman.");
    console.log("[AKSI] Kurangi stok buku.");
    console.log("[AKSI] Kirim konfirmasi.");
    console.log("[SELESAI] Peminjaman berhasil.\n");
    return { berhasil: true, catatan };
}

prosesPeminjaman(new Buku("978-1", "Clean Code", 1), new Anggota(1, "Rani"));
prosesPeminjaman(new Buku("978-2", "Design Patterns", 1), new Anggota(2, "Budi", 15000));
prosesPeminjaman(new Buku("978-3", "UML Distilled", 1), new Anggota(3, "Sinta", 0, 3));

class BukuReferensi extends Buku {
    constructor(isbn, judul, eksemplarTersedia, durasiMaksJam = 4) {
    super(isbn, judul, eksemplarTersedia);
    this.kategori = "REFERENSI";
    this.durasiMaksJam = durasiMaksJam;
    }
}

function prosesPeminjamanLengkap(buku, anggota, persetujuan = null) {
    console.log("[CEK] Buku berkategori Referensi?");
    const isReferensi = buku.kategori === "REFERENSI";

    if (isReferensi) {
    console.log("[CEK] Ada persetujuan pustakawan?");
    if (!persetujuan || !persetujuan.disetujui) {
    console.log(`[TOLAK] "${buku.judul}" butuh persetujuan pustakawan.\n`);
    return { berhasil: false, alasan: "BUTUH_PERSETUJUAN_PUSTAKAWAN" };
    }
    console.log(`[INFO] Disetujui oleh ${persetujuan.pustakawan}.`);
    }

    const hasil = prosesPeminjaman(buku, anggota);

    if (hasil.berhasil && isReferensi) {
    hasil.catatan.jenis = "BACA_DI_TEMPAT";
    hasil.catatan.batasJam = buku.durasiMaksJam;
    console.log(`[AKSI] Set batas baca ${buku.durasiMaksJam} jam di tempat.\n`);
    }
    return hasil;
}

console.log("=== UJI JALUR REFERENSI ===");
prosesPeminjamanLengkap(
    new BukuReferensi("978-4", "KBBI Edisi V", 2),
    new Anggota(4, "Dewi")
); 

prosesPeminjamanLengkap(
    new BukuReferensi("978-5", "Ensiklopedia Sains", 2),
    new Anggota(5, "Fajar"),
    { disetujui: true, pustakawan: "Bu Ratna" }
); // berhasil, baca di  tempat

prosesPeminjamanLengkap(
    new Buku("978-6", "Refactoring", 1),
    new Anggota(6, "Gilang")
); 
const GUARD_CONDITIONS = [
    { node: "D1", pertanyaan: "Stok tersedia?", guardYa: "[eksemplarTersedia > 0]", guardTidak: "[eksemplarTersedia <= 0]", akibat: "STOK_HABIS" },
    { node: "D2", pertanyaan: "Punya tunggakan?", guardYa: "[tunggakan > 0]", guardTidak: "[tunggakan == 0]", akibat: "ADA_TUNGGAKAN" },
    { node: "D3", pertanyaan: "Pinjaman aktif penuh?", guardYa: "[peminjamanAktif >= 3]", guardTidak: "[peminjamanAktif < 3]", akibat: "BATAS_PINJAM" },
    { node: "D4", pertanyaan: "Buku Referensi?", guardYa: "[kategori == 'REFERENSI']", guardTidak: "[kategori != 'REFERENSI']", akibat: "masuk cek persetujuan" },
    { node: "D5", pertanyaan: "Disetujui pustakawan?", guardYa: "[persetujuan.disetujui == true]", guardTidak: "[persetujuan == null || !disetujui]", akibat: "BUTUH_PERSETUJUAN_PUSTAKAWAN" },
];

console.log("=== GUARD CONDITION UNTUK DIAGRAM FINAL ===");
console.table(GUARD_CONDITIONS);
console.log("Catatan: setiap decision node hanya boleh punya guard yang");
console.log("saling eksklusif (mutually exclusive) dan lengkap (complete).\n");

const TEMPLATE_EVALUASI = [
    { kriteria: "Kelengkapan decision node", bobot: 0.25, baselineManual: 0, drafAI: 0 },
    { kriteria: "Ketepatan guard condition", bobot: 0.25, baselineManual: 0, drafAI: 0 },
    { kriteria: "Kesesuaian dengan notasi UML", bobot: 0.20, baselineManual: 0, drafAI: 0 },
    { kriteria: "Keterbacaan / kerapian alur", bobot: 0.15, baselineManual: 0, drafAI: 0 },
    { kriteria: "Waktu pengerjaan (efisiensi)", bobot: 0.15, baselineManual: 0, drafAI: 0 },
];

function hitungSkor(template) {
    const total = (kolom) =>
    template.reduce((acc, r) => acc + r.bobot * r[kolom], 0).toFixed(2);
    return {
    baselineManual: total("baselineManual"),
    drafAI: total("drafAI"),
    };
}

console.log("=== TEMPLATE EVALUASI (isi skor 1-5 di tiap kolom) ===");
console.table(TEMPLATE_EVALUASI);
console.log("Skor akhir:", hitungSkor(TEMPLATE_EVALUASI));
console.log("Kesimpulan diisi manual: mana yang lebih unggul & kenapa.");