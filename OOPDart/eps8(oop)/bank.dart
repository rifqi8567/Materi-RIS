import 'dart:io';

// Kelas BankAccount sebagai superclass
class BankAccount {
  String _accountName;
  double _balance;

  BankAccount(this._accountName, double balance)
      : _balance = (balance >= 0) ? balance : throw ArgumentError('Saldo awal tidak boleh negatif');

  // Getter untuk membaca saldo
  double get balance => _balance;

  // Setter untuk memastikan saldo tidak negatif
  set balance(double amount) {
    if (amount < 0) {
      print("Saldo tidak boleh negatif.");
    } else {
      _balance = amount;
    }
  }

  // Getter untuk membaca nama akun
  String get accountName => _accountName;

  // Metode untuk menambah saldo
  void deposit(double amount) {
    if (amount > 0) {
      _balance += amount;
      print("Deposit berhasil. Saldo saat ini: $_balance");
    } else {
      print("Jumlah deposit harus lebih dari 0.");
    }
  }

  // Metode withdraw yang akan dioverride di subclass
  void withdraw(double amount) {
    print("Metode withdraw harus diimplementasikan di subclass.");
  }
}

// Subclass SavingsAccount dengan fitur interestRate
class SavingsAccount extends BankAccount {
  double interestRate;

  SavingsAccount(String accountName, double balance, this.interestRate)
      : super(accountName, balance);

  // Override metode withdraw: saldo tidak boleh negatif
  @override
  void withdraw(double amount) {
    if (amount > 0 && amount <= balance) {
      balance -= amount;
      print("Penarikan berhasil. Saldo tersisa: $balance");
    } else {
      print("Penarikan gagal. Saldo tidak mencukupi.");
    }
  }
}

// Subclass CurrentAccount dengan fitur overdraftLimit
class CurrentAccount extends BankAccount {
  double overdraftLimit;

  CurrentAccount(String accountName, double balance, this.overdraftLimit)
      : super(accountName, balance);

  // Override metode withdraw: bisa menarik saldo hingga batas cerukan (overdraft)
  @override
  void withdraw(double amount) {
    if (amount > 0 && (balance - amount) >= -overdraftLimit) {
      balance -= amount;
      print("Penarikan berhasil. Saldo tersisa: $balance");
    } else {
      print("Penarikan gagal. Melebihi batas overdraft.");
    }
  }
}


