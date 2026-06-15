void main() {
  //2 kondisi
  var nilai = 60;
  var absen = 80;
  if(nilai>= 75 && absen >=75){
  print('Selamat Anda Lulus'); 

  }else {
    print('Anda tidak Lulus');
  }


//3 / byk kondisi
var nilai2 = 100;
var absen2 = 30;

if(nilai2 >=90 && absen2 >=90){
  print('Niali A');

}else if(nilai2 >= 80 && absen2 >= 80){
  print('Nilai B');
}else if(nilai2 >= 70 && absen2 >= 70){
  print('Nilai C');
}else if(nilai2 >= 60 && absen2 >= 60){
  print('Nilai D');
}else{
  print('Anda Gagal');
}
}