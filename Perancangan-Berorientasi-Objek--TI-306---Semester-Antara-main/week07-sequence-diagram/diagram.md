# Diagram Peminjaman Buku

```mermaid
sequenceDiagram
    autonumber
    actor Anggota
    participant UI as Interface Pinjam
    participant Sistem as Sistem Kontroler
    participant DB as Database/Katalog

    Anggota->>UI: Masukkan ID Buku
    activate UI
    UI->>Sistem: validasiPermintaan(idBuku, idAnggota)
    activate Sistem
    
    Sistem->>DB: cekKetersediaan(idBuku)
    activate DB
    DB-->>Sistem: statusTersedia (true)
    deactivate DB
    
    Sistem->>DB: kurangiStok(idBuku)
    activate DB
    DB-->>Sistem: stokDiperbarui
    deactivate DB

    Sistem->>DB: buatRecordPeminjaman(idAnggota, idBuku)
    activate DB
    DB-->>Sistem: recordTersimpan
    deactivate DB
    
    Sistem-->>UI: konfirmasiBerhasil
    deactivate Sistem
    
    UI-->>Anggota: Tampilkan Struk / Status Pinjam
    deactivate UI
```