void main() {
  int? age = null;

  if (age !=null){  //null chek
    double ageDouble = age.toDouble();   //null sefty
    print(ageDouble);
  }
  // double ageDouble = age.toDouble(); //null pointer exception

//nullable ke non nullable
String name ='eko';
String? nullableName = name;

print(nullableName);

//non nullable ke nullable
int? nullablePrice = null;

if(nullablePrice != null)
{
int price = nullablePrice;
print(price);
}


String? guest = 'eko';
String guestName = guest ?? 'Guest';  //default value


// String guestName = guest != null ? guest : 'Guest'; //ternary

// if (guest != null) {  //if else
//   guestName = guest;
// }else{
//   guestName = 'Guest';
// }

print(guestName);


//konversi secara paksa

int? nullableNumber;
nullableNumber = 100;
var number = nullableNumber!; //error

print(number);

//mengakses nullable member

int? intNumber;
double? doubleNumber =intNumber?.toDouble();

print(doubleNumber);


}