# Materi Dart - Bab 5

Berikut adalah rangkuman materi dari Bab 5 yang telah diekstrak dan dirapikan agar mudah disalin untuk pembuatan soal ujian.

## 📋 List
**Penjelasan:**
List adalah koleksi terurut dari item-items. List di Dart bisa berisi elemen dengan tipe data yang sama atau berbeda (dynamic). List dimulai dari index 0.

Poin Penting:
- List terurut berdasarkan index (dimulai dari 0)
- Bisa berisi duplikat
- Bisa berisi berbagai tipe data (dynamic)

**Membuat List:**
```dart
void main() {
  // List dengan tipe data spesifik
  List<String> buah = ['Apel', 'Jeruk', 'Mangga'];

  // List dengan tipe data angka
  List<int> angka = [1, 2, 3, 4, 5];

  // List dynamic (bisa berbagai tipe)
  var campur = ['Teks', 123, true, null];

  // List kosong dengan tipe tertentu
  List<double> nilai = [];

  print(buah); // [Apel, Jeruk, Mangga]
  print(angka.length); // 5
}
```
*Tips: Gunakan `List<TipeData>` untuk type safety yang lebih baik!*

**Akses & Modifikasi:**
```dart
void main() {
  List<String> warna = ['Merah', 'Hijau', 'Biru'];

  // Mengakses elemen
  print(warna[0]); // Merah
  print(warna[2]); // Biru
  print(warna.first); // Merah
  print(warna.last); // Biru

  // Memodifikasi elemen
  warna[1] = 'Kuning';
  print(warna); // [Merah, Kuning, Biru]

  // Mengecek panjang
  print(warna.length); // 3
}
```
Property/Method:
- `list[index]`: Akses elemen di index
- `.first`: Elemen pertama
- `.last`: Elemen terakhir
- `.length`: Jumlah elemen

**Menambah & Menghapus:**
```dart
void main() {
  List<String> hewan = ['Kucing', 'Anjing'];

  // Menambah di akhir
  hewan.add('Burung');
  
  // Menambah beberapa sekaligus
  hewan.addAll(['Ikan', 'Kelinci']);
  
  // Menambah di posisi tertentu
  hewan.insert(1, 'Hamster');

  // Menghapus elemen tertentu
  hewan.remove('Burung');
  
  // Menghapus berdasarkan index
  hewan.removeAt(0);
  
  // Menghapus elemen terakhir
  hewan.removeLast();
}
```
Method:
- `.add()`: Tambah di akhir
- `.addAll()`: Tambah beberapa
- `.insert(i, el)`: Tambah di posisi i
- `.remove()`: Hapus elemen
- `.removeAt()`: Hapus di index

**Method Penting & Iterasi:**
```dart
void main() {
  List<int> nilai = [85, 90, 78, 92, 88];

  // Mengecek keberadaan
  print(nilai.contains(90)); // true

  // Mencari index
  print(nilai.indexOf(78)); // 2

  // Mengurutkan
  nilai.sort(); // ascending
  nilai.sort((a, b) => b.compareTo(a)); // descending

  // Iterasi dengan for-in
  for (var item in nilai) {
    print(item);
  }

  // Iterasi dengan forEach
  nilai.forEach((item) => print(item));

  // Map untuk transformasi
  var doubled = nilai.map((n) => n * 2).toList();

  // Where untuk filter
  var genap = nilai.where((n) => n % 2 == 0).toList();
}
```

---

## 🔢 Set
**Penjelasan:**
Set adalah koleksi item unik yang tidak terurut. Set tidak mengizinkan duplikasi dan sangat efisien untuk operasi pencarian.

Sintaks Dasar:
```dart
Set<TipeData> namaSet = {elemen1, elemen2};
// atau
var namaSet = <TipeData>{};
```
*Perhatian: `{}` tanpa tipe = Map, bukan Set!*
```dart
var mapKosong = {};      // ini Map
var setKosong = <int>{}; // ini Set
```

**Keunikan Elemen:**
```dart
void main() {
  // Set dengan tipe data spesifik
  Set<int> angkaUnik = {1, 2, 3, 4, 5};
  print(angkaUnik); // {1, 2, 3, 4, 5}

  // Set otomatis menghapus duplikat!
  Set<int> denganDuplikat = {1, 2, 2, 3, 3, 3, 4};
  print(denganDuplikat); // {1, 2, 3, 4}

  // Set kosong
  var buah = <String>{};
}
```
Kapan Pakai Set?
- Perlu menyimpan nilai unik
- Perlu cek keberadaan elemen dengan cepat
- Perlu menghilangkan duplikat dari List

**Operasi Dasar:**
```dart
void main() {
  Set<String> buah = {};

  // Menambah elemen
  buah.add('Apel');
  buah.add('Jeruk');
  buah.add('Mangga');
  buah.add('Apel'); // Tidak ditambahkan (duplikat)

  print(buah); // {Apel, Jeruk, Mangga}
  print(buah.length); // 3

  // Menambah beberapa sekaligus
  buah.addAll(['Pisang', 'Anggur']);

  // Menghapus elemen
  buah.remove('Jeruk');

  // Mengecek keberadaan
  print(buah.contains('Apel')); // true
}
```

**Konversi dengan List:**
```dart
void main() {
  // List ke Set (menghilangkan duplikat)
  List<int> arrayAngka = [1, 2, 2, 3, 4, 4, 5];
  Set<int> setAngka = arrayAngka.toSet();
  print(setAngka); // {1, 2, 3, 4, 5}

  // Set ke List
  List<int> listDariSet = setAngka.toList();
  print(listDariSet); // [1, 2, 3, 4, 5]

  // Menghilangkan duplikat dari List
  List<String> nama = ['Andi', 'Budi', 'Andi', 'Citra'];
  List<String> namaUnik = nama.toSet().toList();
  print(namaUnik); // [Andi, Budi, Citra]
}
```

**Operasi Set:**
```dart
void main() {
  Set<int> setA = {1, 2, 3, 4};
  Set<int> setB = {3, 4, 5, 6};

  // Union (gabungan)
  var union = setA.union(setB);
  print('Union: ' + union.toString());

  // Intersection (irisan)
  var intersection = setA.intersection(setB);
  print('Intersection: ' + intersection.toString());

  // Difference (selisih)
  var difference = setA.difference(setB);
  print('Difference: ' + difference.toString());
}
```
Operasi:
- `.union()`: Semua elemen dari kedua set
- `.intersection()`: Elemen yang sama
- `.difference()`: Elemen hanya di set pertama

---

## 🗺️ Map
**Penjelasan:**
Map adalah koleksi pasangan key-value (kunci-nilai). Key bersifat unik, sedangkan value bisa duplikat.

Poin Penting:
- Key harus unik
- Value bisa duplikat
- Cocok untuk data yang memiliki identifier

**Membuat Map:**
```dart
void main() {
  // Map dengan tipe data spesifik
  Map<String, String> siswa = {
    'nama': 'Budi',
    'kelas': '11 IPA',
    'sekolah': 'SMA Negeri 1'
  };
  print(siswa);

  // Map dengan tipe berbeda
  Map<String, dynamic> produk = {
    'nama': 'Laptop',
    'harga': 8000000,
    'stok': 10,
    'tersedia': true
  };
  print(produk);

  // Map kosong
  var nilai = <String, int>{};
}
```

**Akses & Modifikasi:**
```dart
void main() {
  Map<String, int> umur = {
    'Andi': 17,
    'Budi': 18,
    'Citra': 17
  };

  // Mengakses nilai
  print(umur['Andi']); // 17
  print(umur['Deni']); // null (key tidak ada)

  // Menambah data baru
  umur['Deni'] = 19;

  // Mengupdate nilai
  umur['Andi'] = 18;

  // Menghapus data
  umur.remove('Budi');

  // Mengecek key & value
  print(umur.containsKey('Citra')); // true
  print(umur.containsValue(17)); // true

  // Ukuran Map
  print(umur.length); // 3
}
```

**Iterasi:**
```dart
void main() {
  Map<String, int> nilai = {
    'Matematika': 85,
    'Fisika': 90,
    'Kimia': 88
  };

  // Iterasi keys
  for (var key in nilai.keys) {
    print(key);
  }

  // Iterasi values
  for (var value in nilai.values) {
    print(value);
  }

  // Iterasi key-value dengan forEach
  nilai.forEach((key, value) {
    print(key + ': ' + value.toString());
  });

  // Menggunakan entries
  for (var entry in nilai.entries) {
    print(entry.key + ': ' + entry.value.toString());
  }
}
```

**Nested Map:**
```dart
void main() {
  // Map bersarang
  Map<String, Map<String, dynamic>> mahasiswa = {
    'M001': {
      'nama': 'Andi Pratama',
      'jurusan': 'Informatika',
      'ipk': 3.75
    },
    'M002': {
      'nama': 'Siti Nurhaliza',
      'jurusan': 'Sistem Informasi',
      'ipk': 3.85
    }
  };

  // Akses nested data
  print(mahasiswa['M001']?['nama']); // Andi Pratama
  print(mahasiswa['M002']?['ipk']); // 3.85

  // Iterasi nested map
  mahasiswa.forEach((nim, data) {
    print('NIM: ' + nim);
    print('Nama: ' + data['nama']);
    print('---');
  });
}
```

---

## 🔣 Symbol
**Penjelasan:**
Symbol adalah identifier unik yang digunakan untuk metadata dan reflection. Symbol berguna untuk menghindari konflik nama.

Kapan Pakai Symbol?
- Konstanta yang tidak berubah
- Key untuk Map tanpa konflik dengan String
- Event types dan routing identifiers
- Reflection dan metadata

**Membuat Symbol:**
```dart
void main() {
  // Membuat Symbol
  Symbol sym1 = #halo;
  Symbol sym2 = #halo;
  Symbol sym3 = #dunia;

  print(sym1); // Symbol("halo")
  
  // Symbol dengan nama sama = sama
  print(sym1 == sym2); // true
  print(sym1 == sym3); // false

  // Symbol dari String
  var symFromString = Symbol('greeting');
  print(symFromString); // Symbol("greeting")
}
```

**Dalam Map:**
```dart
void main() {
  // Menggunakan Symbol sebagai key
  Map<Symbol, String> konfigurasi = {
    #nama: 'Aplikasi Saya',
    #versi: '1.0.0',
    #author: 'Developer'
  };

  print(konfigurasi[#nama]); // Aplikasi Saya
  print(konfigurasi[#versi]); // 1.0.0

  // Symbol mencegah konflik dengan string key
  Map<dynamic, String> campuran = {
    'nama': 'String key',
    #nama: 'Symbol key'
  };

  print(campuran['nama']); // String key
  print(campuran[#nama]); // Symbol key
}
```

**Untuk Konstanta:**
```dart
// Symbol sering digunakan untuk konstanta
class EventType {
  static const Symbol onStart = #onStart;
  static const Symbol onStop = #onStop;
  static const Symbol onPause = #onPause;
}

void main() {
  Symbol currentEvent = EventType.onStart;

  if (currentEvent == EventType.onStart) {
    print('Aplikasi dimulai');
  } else if (currentEvent == EventType.onStop) {
    print('Aplikasi dihentikan');
  }
}
```

**Use Case Praktis:**
```dart
// Symbol untuk routing identifiers
class Routes {
  static const Symbol home = #home;
  static const Symbol profile = #profile;
  static const Symbol settings = #settings;
}

void navigateTo(Symbol route) {
  if (route == Routes.home) {
    print('Navigasi ke Home');
  } else if (route == Routes.profile) {
    print('Navigasi ke Profile');
  }
}

// Symbol untuk event types
Map<Symbol, Function> eventHandlers = {
  #onClick: () => print('Button clicked'),
  #onHover: () => print('Mouse hover'),
  #onSubmit: () => print('Form submitted'),
};

void main() {
  navigateTo(Routes.home);
  eventHandlers[#onClick]?.call();
}
```

---

## 🔀 If & Else
**Penjelasan:**
If dan Else adalah struktur kontrol untuk membuat keputusan. Kode dijalankan berdasarkan kondisi true atau false.

**If Sederhana:**
```dart
void main() {
  int usia = 18;

  // If sederhana
  if (usia >= 17) {
    print('Anda sudah boleh memiliki SIM');
  }

  // If-Else
  int nilai = 75;

  if (nilai >= 75) {
    print('Lulus');
  } else {
    print('Tidak Lulus');
  }
}
```

**If-Else If-Else:**
```dart
void main() {
  int score = 85;
  String grade;

  if (score >= 90) {
    grade = 'A';
  } else if (score >= 80) {
    grade = 'B';
  } else if (score >= 70) {
    grade = 'C';
  } else if (score >= 60) {
    grade = 'D';
  } else {
    grade = 'E';
  }

  print('Grade: ' + grade); // Grade: B
}
```

**Nested If:**
```dart
void main() {
  bool sudahLogin = true;
  bool isPremium = true;

  if (sudahLogin) {
    if (isPremium) {
      print('Akses penuh diberikan');
    } else {
      print('Akses terbatas');
    }
  } else {
    print('Silakan login terlebih dahulu');
  }
}
```

**Operator Logika:**
```dart
void main() {
  String username = 'admin';
  String password = '12345';

  // AND (&&) - semua kondisi harus true
  if (username == 'admin' && password == '12345') {
    print('Login berhasil');
  }

  // OR (||) - salah satu kondisi true
  String hari = 'Sabtu';
  if (hari == 'Sabtu' || hari == 'Minggu') {
    print('Akhir pekan!');
  }

  // NOT (!) - membalik boolean
  bool sudahBayar = false;
  if (!sudahBayar) {
    print('Silakan lakukan pembayaran');
  }
}
```
Operator:
- `&&` : AND (Semua true)
- `||` : OR (Salah satu true)
- `!` : NOT (Membalik nilai)

**Ternary Operator:**
```dart
void main() {
  int umur = 20;

  // Ternary operator
  // kondisi ? nilaiJikaTrue : nilaiJikaFalse
  String status = (umur >= 18) ? 'Dewasa' : 'Belum Dewasa';
  print(status); // Dewasa

  // Null-aware operator (??)
  String? nama;
  String tampilNama = nama ?? 'Nama tidak tersedia';
  print(tampilNama);

  // If-null assignment (??=)
  int? angka;
  angka ??= 10; // Assign jika null
  print(angka); // 10
}
```

---

## 🎛️ Switch Case
**Penjelasan:**
Switch Case adalah alternatif dari If-Else untuk memeriksa nilai tunggal terhadap multiple case. Lebih mudah dibaca ketika ada banyak kondisi.

**Contoh Dasar:**
```dart
void main() {
  int hari = 3;
  String namaHari;

  switch (hari) {
    case 1:
      namaHari = 'Senin';
      break;
    case 2:
      namaHari = 'Selasa';
      break;
    case 3:
      namaHari = 'Rabu';
      break;
    default:
      namaHari = 'Hari tidak valid';
  }

  print(namaHari); // Rabu
}
```

**Multiple Cases:**
```dart
void main() {
  String bulan = 'Februari';

  switch (bulan) {
    case 'Desember':
    case 'Januari':
    case 'Februari':
      print('Musim: Hujan');
      break;
    case 'Maret':
    case 'April':
    case 'Mei':
      print('Musim: Peralihan');
      break;
    default:
      print('Musim: Peralihan');
  }
}
```

**Kalkulator:**
```dart
void main() {
  String operator = '+';
  double a = 10, b = 5;
  double hasil;

  switch (operator) {
    case '+':
      hasil = a + b;
      break;
    case '-':
      hasil = a - b;
      break;
    case '*':
      hasil = a * b;
      break;
    case '/':
      if (b != 0) {
        hasil = a / b;
      } else {
        print('Error: Tidak bisa membagi dengan 0');
        return;
      }
      break;
    default:
      print('Operator tidak valid');
      return;
  }

  print(a.toString() + ' ' + operator + ' ' + b.toString() + ' = ' + hasil.toString());
}
```

**Dart 3 Pattern Matching:**
```dart
void main() {
  // Switch expression (Dart 3)
  int angka = 2;
  String hasil = switch (angka) {
    1 => 'Satu',
    2 => 'Dua',
    3 => 'Tiga',
    _ => 'Lainnya'
  };
  print(hasil); // Dua

  // Switch dengan range
  int nilai = 85;
  String grade = switch (nilai) {
    >= 90 && <= 100 => 'A',
    >= 80 && < 90 => 'B',
    >= 70 && < 80 => 'C',
    >= 60 && < 70 => 'D',
    _ => 'E'
  };
  print('Grade: ' + grade); // Grade: B
}
```
Dart 3 Features:
- `=>` untuk return langsung
- `_` sebagai default
- Pattern matching dengan range

---

## ⏭️ Break & Continue
**Penjelasan:**
- **Break**: Menghentikan loop sepenuhnya dan keluar
- **Continue**: Melewati iterasi saat ini, lanjut ke berikutnya

**Break - Dalam Loop:**
```dart
void main() {
  // Mencari angka tertentu
  print('Mencari angka 5:');
  for (int i = 1; i <= 10; i++) {
    if (i == 5) {
      print('Angka 5 ditemukan!');
      break; // Berhenti saat menemukan 5
    }
    print(i);
  }
}
```

**Continue - Dalam Loop:**
```dart
void main() {
  // Melewati angka genap, print ganjil saja
  print('Angka ganjil dari 1-10:');
  for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
      continue; // Lewati angka genap
    }
    print(i);
  }

  // Filter siswa yang lulus
  List<int> nilaiSiswa = [85, 45, 90, 60, 75, 50, 95];
  
  print('Siswa yang lulus (nilai >= 70):');
  for (var nilai in nilaiSiswa) {
    if (nilai < 70) continue; // Skip nilai < 70
    print('Nilai: ' + nilai.toString());
  }
}
```

**Nested Loop - Break & Continue:**
```dart
void main() {
  // Break dalam nested loop (keluar inner loop saja)
  for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
      if (i == 2 && j == 2) {
        break; // Keluar dari inner loop saja
      }
      print('i: ' + i.toString() + ', j: ' + j.toString());
    }
  }

  // Continue dalam nested loop
  for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
      if (i == 2 && j == 2) {
        continue; // Lewati iterasi ini saja
      }
      print('i: ' + i.toString() + ', j: ' + j.toString());
    }
  }
}
```

**Labeled Break & Continue:**
```dart
void main() {
  // Labeled break - keluar dari outer loop
  outerLoop:
  for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
      if (i == 2 && j == 2) {
        print('Breaking outer loop');
        break outerLoop; // Keluar dari outer loop!
      }
      print('i: ' + i.toString() + ', j: ' + j.toString());
    }
  }

  // Labeled continue - lanjut ke outer loop
  outerLoop2:
  for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
      if (j == 2) {
        continue outerLoop2; // Lanjut ke iterasi outer
      }
      print('i: ' + i.toString() + ', j: ' + j.toString());
    }
  }
}
```
