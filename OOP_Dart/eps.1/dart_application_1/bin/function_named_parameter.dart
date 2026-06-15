void sayHello({String? fristName,
 required String? middleName,    //required parameter
 String lastName = 'Default'}) {    //default parameter value
  print('Hello $fristName $middleName $lastName');
}

void main(){
  sayHello(fristName: 'ahmad', middleName: 'rifqi', lastName: 'zaid');
  sayHello(lastName: 'rifqi', middleName: 'zaid', fristName: 'Muhammad');
  sayHello(middleName: 'ahmad');
  sayHello(fristName: 'zaid', middleName: 'ahmad');
  sayHello(lastName: 'rifqi', middleName: 'ahmad');
}