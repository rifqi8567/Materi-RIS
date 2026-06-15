//OPERATOR TYPE TEST
/* is = true jika type data sesuai
, is! = true jika type data tdk sesuai
, as = melakukan konversi type data secara paksa
, as!
 hasil dari operator ini bersifat bool
*/

void main() {
  dynamic variable = 100;

  var variableInt = variable as int;

  print(variable);
  print(variableInt);

  print(variable is int);
  print(variable is String);
  print(variable is bool);

  print(variable is! int);
  print(variable is! String);
  print(variable is! bool);
}