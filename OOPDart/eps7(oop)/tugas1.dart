

class Pohon {
  // Private properties
  String? _namaPohon;
  bool? _isAkar;
  int? _umur;
  double? tinggi;

  // Setter dan Getter untuk akses data
  void setNamaPohon(String nama) {
    _namaPohon = nama;        
  }

  String? getNamaPohon() {
    return _namaPohon;
  }

  void setUmur(int umur) {
    if (umur >= 0) {
      _umur = umur;
    } else {
      print("Umur tidak boleh negatif!");
    }
  }

  int? getUmur() {
    return _umur;
  }

  void setIsAkar(bool isAkar) {
    _isAkar = isAkar;
  }

  bool? getIsAkar() {
    return _isAkar;
  }
}

