class Bank {
  String _norek;
  double _saldo;

  Bank (this._norek, this._saldo);

  // getter
  double get saldo => _saldo;     

  set topup(double add) {      // setter
  if (add > 0) {
    _saldo = add;             // menambah saldo
  }else {
    print('Saldo tidak boleh kurang dari 0');
  }
    
  }
}