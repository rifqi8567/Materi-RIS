//MAP
/*
 * Map adalah tipe data kumpulan pasangan antara key dan value
 * key adalah index dan value adalah data nya
 * urutan data nya di mulai dari 0
 * menentukan key dan type data secara manual
 * jika memasukkan dgn data key yg sudah ada maka data key yg lama langsung terhapus dan di gantikan dgn yg baru
 * Berikut adalah tulisan yang ada di foto:
 Untuk membuat Map, kita menggunakan perintah sebagai berikut:
  *`Map<TipeKey, TipeValue> namaVariable = {};`
  *`var namaVariable = Map<TipeKey, TipeValue>();`
  *`var namaVariable = <TipeKey, TipeValue>{};`
 */

void main() {
  Map<String, String> names = {};
  var products = Map<String, String>();
  var addres = <String, String>{};

  print(names);
  print(products);
  print(addres);

  /**
   * Manipulasi Map
  *Operator / Method / Property	 |   Keterangan
  *map.length                    |  	Mendapatkan panjang Map
  *map[key]                      |  	Mendapatkan data di Map
  *map[key]=value                |   Mengubah data di Map
  *map.remove(key)	             |   Menghapus data di Map
   */

  var name = <String, String> {
    'first': 'ahmad',   //deklareasi langsung
    'seccond': 'zaid',
    'last': 'budi'
  };


  //deklarasi tdk langsung
  // name['first'] = 'Ahmad';
  // name['seccond']= 'zaid';
  // name['last'] = 'budi';

  print(name);
  print(name['first']);//ngambil satu
  print(name.length);//panjang map

  name['seccond'] = 'rafi';//ganti data
  print(name);

  name.remove('seccond');//hapus data
  print(name);

}
