class Kucing {
  String jenis_kucing;
  int _umur_kucing;

  Kucing (this.jenis_kucing, this._umur_kucing);

  void _infoKucing(){
    print('$jenis_kucing memiliki umur $_umur_kucing tahun');
  }

  void infoKucing(){
    return _infoKucing();
  }

  int getUmurKucing(){
     return _umur_kucing;
  }

}

class Macan extends Kucing {
  String nama_macan;

  Macan(super.jenis_kucing, super.umur_kucing, this.nama_macan);

  void infoMacan(){
    print('$nama_macan : $jenis_kucing memiliki umur $_umur_kucing tahun');
  }
}