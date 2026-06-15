import 'dart:io';
import 'bank.dart';
void main() {
  // Input pengguna
  stdout.write("Masukkan nama akun bank: ");
  String accountName = stdin.readLineSync()!;

  stdout.write("Masukkan saldo awal: ");
  double initialBalance = double.tryParse(stdin.readLineSync()!) ?? 0;

  stdout.write("Pilih jenis akun (1: Savings, 2: Current): ");
  int accountType = int.tryParse(stdin.readLineSync()!) ?? 1;

  BankAccount account;

  if (accountType == 1) {
    stdout.write("Masukkan suku bunga (%): ");
    double interestRate = double.tryParse(stdin.readLineSync()!) ?? 0;
    account = SavingsAccount(accountName, initialBalance, interestRate);
  } else {
    stdout.write("Masukkan batas overdraft: ");
    double overdraftLimit = double.tryParse(stdin.readLineSync()!) ?? 0;
    account = CurrentAccount(accountName, initialBalance, overdraftLimit);
  }

  print("\nAkun berhasil dibuat untuk ${account.accountName} dengan saldo ${account.balance}");

  // Menu interaksi
  while (true) {
    print("\n1. Cek Saldo");
    print("2. Deposit");
    print("3. Withdraw");
    print("4. Keluar");
    stdout.write("Pilih opsi: ");
    int choice = int.tryParse(stdin.readLineSync()!) ?? 4;

    if (choice == 1) {
      print("Saldo saat ini: ${account.balance}");
    } else if (choice == 2) {
      stdout.write("Masukkan jumlah deposit: ");
      double amount = double.tryParse(stdin.readLineSync()!) ?? 0;
      account.deposit(amount);
    } else if (choice == 3) {
      stdout.write("Masukkan jumlah yang ingin ditarik: ");
      double amount = double.tryParse(stdin.readLineSync()!) ?? 0;
      account.withdraw(amount);
    } else if (choice == 4) {
      print("Terima kasih telah menggunakan layanan perbankan kami.");
      break;
    } else {
      print("Pilihan tidak valid.");
    }
  }
}


