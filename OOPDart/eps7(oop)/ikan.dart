class Ikan {
  String nama_Ikan;        // entitas    //public
  int _berat_Ikan;                       //private

  Ikan(this.nama_Ikan, this._berat_Ikan); // Constructor fungsinya untuk menginisialisasi nilai dari variabel

  void _ikanApaItu() {
    // Method
    print("$nama_Ikan adalah ikan yang memiliki berat $_berat_Ikan gram.");
  }
   
   void ikanApaItu(){
    return _ikanApaItu();
   }
   int getBerat_Ikan (){
      return _berat_Ikan;
   } //getter
}