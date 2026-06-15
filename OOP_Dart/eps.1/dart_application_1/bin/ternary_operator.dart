//TERNARY OPERATOR

void main() {

  // if else biasa
  var nilai = 80;
  String ucapan;

  if(nilai >= 75) {
    ucapan = 'Selamat Anda Lulus';
  }else{
    ucapan = 'Anda Tidak Lulus';
  }

  print(ucapan);


  var nilai1 = 90;
  var ucapan1 = nilai1 >= 75 ? 'selamat anda lulus ' : 'anda tidak lulus';
  print(ucapan1);

}