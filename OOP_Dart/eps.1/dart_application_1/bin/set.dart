//SET
//set hampir sdama seperti list tapi ada perbedaan
//set tidak bisa di ubah data nya jika sudah dimasukkan maka akan bersifta permanin
//set tidak memiliki nilai duplikat jadi jika kita memasukkan 2 data yg sama maka hanya data1 yg akan di terima
//set.length = mendapatkan panjang set
void main() {
  Set<int> numbers = {};
  final numberDouble = <String> {};
  print(numbers);
  print(numberDouble);

   var names = <String> {
     'ahmad',    //deklarasi langsung
     'zaid',
     'budi'
   };


//deklarasi tdk langsung
  //  names.add('ahmad');
  //  names.add('ahmad');//data duplikat ini tdk bisa di terima di dalam set
  //  names.add('zaid');
  //  names.add('budi');

     print(names);
     print(names.length);

  names.remove('ahmad');
  print(names);
}