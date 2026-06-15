//KONVERSI TYPE DATA
// dari string ke int menggunakan int.parse()
// dari string ke double menggunakan double.parse()
// dari int ke string menggunakan toString()
// dari double ke string menggunakan toString()

void main() {
   var inputString = '1000';
   var inputInt = int.parse(inputString);
   var inputDouble = double.parse(inputString);

   print(inputInt); // Output: 1000
   print(inputDouble); // Output: 1000.0


   var inputIntToDouble = inputInt.toDouble();
   var inputDoubleToInt = inputDouble.toInt();
   var inputDoubleToString = inputDouble.toString();

   print(inputIntToDouble); // Output: 1000.0
   print(inputDoubleToInt); // Output: 1000
   print(inputDoubleToString); // Output: "1000.0"
}