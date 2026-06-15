class Ikan {
  String nama_ikan;    //public
  int _berat_ikan;     //private      //encapsulation

  Ikan(this.nama_ikan, this._berat_ikan);     //constructor

  void _ikanApaItu() {
    print("$nama_ikan adalah ikan berat $_berat_ikan gram");
  }

  void getIkanApaItu(){
    return _ikanApaItu();
  } 

  int getBeratIkan(){
    return _berat_ikan;
  }
}

class Hiu extends Ikan {       //inheritance
  String kembangBiak;
  Hiu(super.nama_ikan, super._berat_ikan, this.kembangBiak);

  void infoIkan() {     //polymorphism
    print('$nama_ikan memiliki berat $_berat_ikan gram dan berkembang biak dengan $kembangBiak');
  }
}