//Operasi && = dan
void main() {
  var nilaiAkhir = 90;
  var nilaiAbsen = 10;

  var apakahNilainAkhirBagus = nilaiAkhir >= 60;
  var apakahNilaiAbsenBagus = nilaiAbsen >= 60;

  print(apakahNilainAkhirBagus);
  print(apakahNilaiAbsenBagus);

  var lulus = apakahNilaiAbsenBagus && apakahNilainAkhirBagus;
  print(lulus);

//operasi || = atau
  var lulus2 = apakahNilaiAbsenBagus || apakahNilainAkhirBagus;
  print(lulus2);

//operasi ! = not
  var lulus3 = !apakahNilaiAbsenBagus;
  print(lulus3);
}