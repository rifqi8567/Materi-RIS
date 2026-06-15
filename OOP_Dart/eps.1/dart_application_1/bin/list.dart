void main() {
  List<int> listInt = [];
  var listString = <String> [];

  print(listInt);
  print(listString);


  var names =<String> [
    //deklarasi langsung
    'ahmad',
    'zaid',
    'budi'
  ];


  //deklarasi tdk langsung
  // names.add('ahmad');
  // names.add('zaid');
  // names.add('budi');

  print(names);
  print(names.length);
  //lengeth = panjang list


  //Index di mulai dari 0
  /*
  list.add(value) = menambah data ke list
  list[index(no.urutan)] = mengambil data dari list
  list[index(no.urutan)] = value -->mengubah data dari list
  listremoveAt(index(no.urutan)) = menghapus data dari list
  */

  print(names[0]);
  names[0] = 'rafi';
  print(names[0]);
  names.removeAt(1);
  print(names);

} 