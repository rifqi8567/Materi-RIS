import 'dart:io';
import 'tugas1.dart';
void main() {
  var pohon = Pohon();

  stdout.write("Masukkan nama pohon: ");
  pohon.setNamaPohon(stdin.readLineSync()!);

  stdout.write("Masukkan tinggi pohon (meter): ");
  pohon.tinggi = double.tryParse(stdin.readLineSync()!) ?? 0; // Public, langsung diakses

  stdout.write("Masukkan umur pohon (tahun): ");
  pohon.setUmur(int.parse(stdin.readLineSync()!));

  stdout.write("Masukkan jenis akar pohon (true: tunggang / false: serabut): ");
  pohon.setIsAkar(stdin.readLineSync()?.toLowerCase() == 'true');

  print("\n=== Data Pohon ===");
  print("Nama pohon: ${pohon.getNamaPohon()}");
  print("Tinggi pohon: ${pohon.tinggi} meter"); // Public property, langsung diakses
  print("Umur pohon: ${pohon.getUmur()} tahun");
  print("Jenis akar: ${pohon.getIsAkar() == true ? "Tunggang" : "Serabut"}");
}
