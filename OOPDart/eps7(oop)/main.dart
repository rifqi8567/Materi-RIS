import 'ikan.dart';
import 'bank.dart';
import 'hewan.dart';

void main() {

  Hewan hewan = Hewan();
  hewan.bersuara();
  Kucing kcng = Kucing();
  kcng.bersuara();
  Kambing k = Kambing ();
  k.bersuara();
  Burung B = Burung();
  B.bersuara();


var akun = Bank('1234', 2000);
print("Rp${akun.saldo}");
akun.topup = -3000.0 ;    // Method
print("Rp${akun.saldo}");


  var hiu = Ikan('hiu', 1000); // Object
  // Ikan ikan = Ikan();
  // ikan.nama_Ikan = 'hiu';
  // ikan._berat_Ikan = 1000;
  hiu.ikanApaItu();
  print('Ini fungsi utama');

}
// Output:
// hiu adalah ikan yang memiliki berat 1000 gram


// aksesmodifier terdiri dari public, private di dart
// public = variabel yang bisa diakses dari luar class
// private = variabel yang hanya bisa diakses dari dalam class
// setter dan getter = method yang digunakan untuk mengakses variabel private dari luar class
// akses modifire adalah kata kunci yang digunakan untuk mengatur hak akses variabel dan method dalam class

