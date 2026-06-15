// VARIABLE
void main () {
  //deklarasi  langsung
  String name2 = 'ahmad zaid';

  //deklarasi tdk langsung
  // String names;
  name2 = 'ahmad zaid';

  //kata kunci var
  final name = 'ahmad zaid';

  print(name);

  print(name2);

  name2 = 'ahmad ';

  print(name);

  print(name);


  // kata kunci final
  //final berfunsi sebagai deklarasi konstanta atau nilai tetap
  // tdk bisa di deklarasi kan ulang tapi isi nya masih bisa di ubah

  var name3 = 'budi';
  final name4 = 'ahmad';
  print(name3);
  print(name4);


// kata kunci const
// const berfungsi sebagai deklarasi konstanta atau nilai tetap
// tdk bisa di deklarasi kan ulang dan  isi nya  tdk bisa di ubah

final array1 = [1,2,3];
const array2 = [1,2,3];

array1[0] = 10;
// array2[0] = 10;

print(array1);
print(array2);


// kata kunci late
late var value = getValue();
print('variable berhasil di buat');
print(value);
}


String getValue() {
  print('getValue() di panggil');
  return 'ahmad zaid';
}

