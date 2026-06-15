# Materi Pembelajaran: Fondasi Function di Dart (Pre-Advanced)

Materi ini dirancang khusus untuk menjembatani pemahaman siswa dari konsep dasar pemrograman menuju materi *Advanced Function* di Dart. Format ini siap disalin ke dalam slide presentasi (PPT) dan dilengkapi dengan panduan verbal (*script*) untuk pengajar.

---

## Slide 1: Apa itu Function?
- **Definisi:** Blok kode mandiri yang berisi instruksi untuk melakukan tugas spesifik dan dapat digunakan berulang kali.
- **Tujuan Utama:** Menghindari penulisan kode yang sama berulang-ulang (*Prinsip DRY: Don't Repeat Yourself*).
- **Manfaat:** 
  - Kode menjadi lebih rapi dan terstruktur.
  - Memudahkan perbaikan jika terjadi *error*.
  - Menghemat waktu dan tenaga *programmer*.

🗣️ **Script Mengajar:**
> *"Halo semuanya! Bayangkan kalian harus menyapu, mengepel, dan membuang sampah setiap hari. Daripada kalian menyuruh asisten rumah tangga dengan instruksi 'sapu lantai, pel lantai, buang sampah' berkali-kali setiap pagi dan sore, kalian bisa membuat satu instruksi baru bernama 'BersihkanRumah'. Nah, perintah 'BersihkanRumah' inilah yang kita sebut sebagai Function di dunia pemrograman. Sekali dibuat, bisa dipanggil berkali-kali!"*

---

## Slide 2: Analogi Function di Dunia Nyata (Mesin Blender)
- **Input (Bahan Baku):** Buah apel, susu, gula.
- **Process (Function bekerja):** Mesin blender menyala, menghaluskan, dan mencampur bahan.
- **Output (Hasil Akhir):** Jus apel yang siap diminum.

🗣️ **Script Mengajar:**
> *"Biar gampang membayangkannya, function itu persis seperti Mesin Blender atau Mesin Pembuat Kopi. Kita masukkan buah ke dalamnya (ini namanya Input), lalu blender akan berputar memproses buah tersebut (ini adalah Process di dalam function), dan akhirnya keluar Jus (ini adalah Output). Mesin blender ini bisa kita pakai ribuan kali untuk buat jus yang berbeda-beda tergantung buah apa yang kita masukkan!"*

> ⚠️ **Catatan penting (kunci yang sering bikin santri bingung):** Blender itu **DIAM dan KOSONG** sampai ada yang datang. Gelasnya ada, tapi tidak ada buah di dalamnya. Buah baru masuk **PERSIS saat kita menekan tombol / memesan**. Inilah yang akan kita buktikan di slide animasi berikutnya.

---

## Slide 2.5: KAPAN Data Masuk? (Slide Animasi Interaktif 🎬)

Slide ini ada di web PPT dengan tombol **▶ Panggil hitung(80)**. Tujuannya menjawab pertanyaan yang paling sering bikin santri bingung: *"Kok data di function kayak muncul tiba-tiba?"*

**Perbandingan yang ditampilkan (dua jalur bergerak):**

| Aspek | `if / else` & `loop` (jalur kiri) | `function` (jalur kanan) |
| --- | --- | --- |
| Datanya | **Dideklarasikan DULU**: `int nilai = 80;` — sudah nangkring di memori | Parameter **KOSONG**: `a = ?` — cuma cetakan/slot |
| Kapan data masuk | Data yang **sudah ada** tinggal diperiksa/diulang | Data baru **DIANTAR MASUK pas dipanggil** `hitung(80)` |
| Setelah selesai | Data tetap hidup di tempatnya | Slot `a` **dihapus lagi** (scope habis) |
| Peribahasa | "Buah sudah di meja, tinggal diolah" | "Masak setelah ada pesanan + bahan diserahkan" |

🗣️ **Script Mengajar:**
> *"Sekarang perhatikan layar. Di kiri ada if/else dan loop. Lihat, angka 80 itu SUDAH ada di meja dari awal, karena kita sudah menulis `int nilai = 80;`. Logika if tinggal memeriksa data yang sudah ada itu. Tidak ada yang perlu diantar.*
>
> *Sekarang lihat kanan, function. Mesinnya DIAM, dan slot `a` masih KOSONG, ada tulisan `a = ?`. Selama belum dipanggil, function ini tidak punya data apa-apa! Nah, saya tekan tombol 'Panggil hitung(80)'... perhatikan! Paket angka 80 TERBANG dari `main()` masuk ke dalam slot `a`. BARU SEKARANG `a` berisi 80. Mesin berputar, hasilnya 160 terbang balik ke `main()`. Dan begitu selesai — lihat — slot `a` KOSONG lagi, datanya dihapus.*
>
> *Jadi inilah bedanya: di if/else dan loop, kita siapkan dulu datanya baru diproses. Tapi di function, mesinnya nunggu kosong, dan data baru lahir tepat di detik function dipanggil, lalu mati lagi setelah selesai. Itu sebabnya parameter disebut 'lubang cetakan kosong' — dia baru terisi pas ada yang menuang adonan ke dalamnya."*

**💡 Tips menjelaskan ke santri (kalau masih bingung):**
- *"Kenapa harus pas dipanggil?"* → Karena function dibuat untuk dipakai **berkali-kali dengan data berbeda**. Kalau datanya dipasang permanen dari awal, dia cuma bisa untuk satu angka saja. Mesin blender yang sama bisa buat jus apel, jus mangga, jus jambu — tergantung buah apa yang kita serahkan **saat memesan**.
- *Analogi warung pesanan:* if/else/loop = **prasmanan** (makanan sudah tersaji di meja, tinggal ambil). function = **warung pesanan / made-to-order** (dapur diam dan kosong, koki baru masak setelah kamu memesan sambil menyerahkan bahan).

---

## Slide 3: Alur Kerja Function (Input ➡️ Process ➡️ Output)
1. **Input (Parameter):** Data yang kita kirimkan masuk ke dalam function agar bisa diproses.
2. **Process (Body Function):** Langkah-langkah logika atau rumus matematika yang mengubah input menjadi sesuatu yang baru.
3. **Output (Return Value):** Hasil akhir yang dikembalikan oleh function ke program utama (ke tempat asal dia dipanggil).

🗣️ **Script Mengajar:**
> *"Jadi urutannya jelas ya: Ada data yang masuk, data itu diproses, lalu ada hasil yang keluar. Perlu dicatat, tidak semua function butuh input atau output. Kadang ada function yang cuma 'menjalankan tugas saja tanpa perlu mengembalikan hasil'. Kita akan lihat bedanya di contoh kode nanti."*

---

## Slide 4: Sintaks (Cara Penulisan) Dasar Function di Dart
```dart
// [Tipe Kembalian] [Nama Function] ( [Parameter] ) {
//     [Proses Logika]
//     return [Hasil];
// }

String buatJus(String buah) {
  String hasil = "Jus " + buah;
  return hasil; // Mengembalikan hasil
}
```

🗣️ **Script Mengajar:**
> *"Ini adalah anatomi dari function di bahasa Dart. Pertama kita tulis Tipe Data apa yang akan dihasilkan, contohnya `String`. Lalu nama function-nya, contohnya `buatJus`. Di dalam kurung lengkung `()` adalah tempat menaruh bahan baku atau inputnya. Terakhir, di dalam kurung kurawal `{}` adalah proses blendernya."*

---

## Slide 5: Awas Tertukar! Parameter vs Argument
- **Parameter:** Variabel penampung saat function *DIBUAT*. (Ibarat: Lubang cetakan kue).
- **Argument:** Nilai asli yang dikirim saat function *DIPANGGIL*. (Ibarat: Adonan asli yang dituang ke cetakan).

```dart
// 'nama' adalah PARAMETER
void sapaSiswa(String nama) { 
  print("Halo, " + nama);
}

void main() {
  // "Budi" adalah ARGUMENT
  sapaSiswa("Budi"); 
}
```

🗣️ **Script Mengajar:**
> *"Banyak pemula yang bingung membedakan Parameter dan Argument. Gampangnya begini: Parameter itu lubang di cetakan kuenya, kita cuma nyiapin tempat. Sedangkan Argument itu adonan asli yang kamu tuang ke lubang cetakan itu. Di layar ini, variabel `nama` adalah cetakannya, dan `"Budi"` adalah adonannya."*

---

## Slide 6: Bedah Kode! Eksekusi Step-by-Step
```dart
1. void main() {
2.   int hasilTambah = tambahAngka(5, 3);
3.   print(hasilTambah);
4. }
5. 
6. int tambahAngka(int a, int b) {
7.   return a + b;
8. }
```

**Alur Eksekusi (Bagaimana komputer membaca kode):**
1. **Baris 1:** Program selalu *start* dari `main()`.
2. **Baris 2:** Program melihat pemanggilan function `tambahAngka(5, 3)`. Program mem-pause `main()` lalu **melompat** ke baris 6.
3. **Baris 6:** Nilai `5` masuk ke variabel `a`, nilai `3` masuk ke variabel `b`.
4. **Baris 7:** Komputer menghitung `5 + 3`, lalu hasilnya (`8`) dikembalikan (`return`) ke baris 2.
5. **Baris 2:** Sekarang variabel `hasilTambah` berisi nilai `8`.
6. **Baris 3:** Program mencetak angka `8` ke layar terminal.

🗣️ **Script Mengajar:**
> *"Mari kita baca kode seperti komputer membacanya. Komputer itu kaku, dia selalu mulai dari blok `main()`. Saat dia ketemu perintah `tambahAngka`, dia akan 'pause' pekerjaan utamanya sebentar, pergi mencari function tersebut, mengerjakan perhitungannya, lalu membawa hasilnya kembali ke tempat asal."*

---

## Slide 7: Jenis-Jenis Function di Dart (Level Dasar)
1. **Void Function:** Function yang *tidak* mengembalikan nilai (hanya melakukan perintah, ibarat *blackhole*).
2. **Function dengan Return Value:** Function yang mengembalikan sebuah nilai / hasil akhir.
3. **Function dengan Parameter:** Function yang membutuhkan lemparan data dari luar.
4. **Function tanpa Parameter:** Function yang bisa berjalan secara mandiri tanpa input luar.

🗣️ **Script Mengajar:**
> *"Di Dart, kalau function depannya menggunakan kata kunci 'void', artinya function itu cuma disuruh kerja tanpa perlu laporan hasil balik. Seperti perintah 'Tolong tutup pintu!'. Tapi kalau function-nya menggunakan 'int', 'String', atau 'bool', artinya setelah bekerja, dia WAJIB mengembalikan sebuah nilai kepada kita."*

---

## Slide 8: Contoh Praktis (Dari Gampang ke Menengah)

**Level 1: Paling Sederhana (Tanpa Input & Output)**
```dart
void ucapkanSalam() {
  print("Selamat Pagi, Semuanya!");
}
```

**Level 2: Membutuhkan Input (Parameter)**
```dart
void cetakNamaSiswa(String namaSiswa) {
  print("Siswa yang dipanggil: $namaSiswa");
}
```

**Level 3: Membutuhkan Input dan Mengembalikan Hasil (Return)**
```dart
int hitungLuasPersegi(int sisi) {
  int luas = sisi * sisi;
  return luas;
}
```

🗣️ **Script Mengajar:**
> *"Kita lihat contoh dari yang paling gampang. `ucapkanSalam` tidak butuh apa-apa, tinggal panggil saja. `cetakNamaSiswa` butuh informasi nama. Sedangkan `hitungLuasPersegi` butuh input ukuran sisi, memprosesnya, lalu dia melemparkan hasil perhitungannya untuk kita gunakan lagi nanti."*

---

## Slide 9: Kesalahan Umum Pemula (Common Mistakes)
1. **Lupa Memanggil Function:** Membuat function panjang lebar, tapi lupa dipanggil di dalam `main()`. *(Kode tidak error, tapi tidak terjadi apa-apa!)*
2. **Salah Tipe Data saat Return:** Function dideklarasikan `int`, tapi didalamnya `return "Halo";` *(Pasti Error!)*
3. **Kekurangan Argument:** Function butuh 2 parameter `(String nama, int umur)`, tapi saat dipanggil cuma diberi 1 argument `sapaOrang("Budi");`
4. **Variabel Lokal (Scope):** Mencoba menggunakan variabel yang ada di dalam function `A` dari dalam function `B`. *(Variabel di dalam function hanya hidup di dalam kurung kurawalnya saja!)*

🗣️ **Script Mengajar:**
> *"Sebagai pemula, kalian pasti sering banget lupa memanggil function yang sudah kalian ketik capek-capek. Ingat, komputer cuma menjalankan apa yang dipanggil di dalam `main()`! Selain itu, perhatikan tipe data kembaliannya, jangan sampai menjanjikan output angka bulat (`int`) tapi yang dikeluarkan malah huruf (`String`)."*

---

## Slide 10: Transisi ➡️ Menuju Advanced Function
- Sejauh ini kita baru belajar "Function Standar" yang memiliki:
  1. Tipe kembalian
  2. Nama yang jelas
  3. Body yang dibungkus `{ }`
- **TAPI TUNGGU!** Programmer itu suka cara yang lebih cepat, ringkas, dan keren.
- *Pertanyaan:* Bagaimana jika sebuah function cukup ditulis dalam **satu baris** saja? *(Arrow Function)*
- *Pertanyaan:* Bagaimana jika ada function yang **tidak punya nama** sama sekali tapi bisa berjalan? *(Anonymous Function)*
- Mari kita naik level ke materi **Advanced Function!**

🗣️ **Script Mengajar:**
> *"Kalian sudah menguasai fundamental function! Tapi di dunia nyata industri perangkat lunak, programmer Dart dan Flutter sangat menyukai kode yang ringkas. Kita akan berkenalan dengan Arrow Function untuk menyingkat kode, dan Anonymous Function yang aneh karena tidak punya nama! Siap? Yuk kita masuk ke Advanced Function!"*
