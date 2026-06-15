//OPTIONAL FUNCTION
//Harus taro di paling belakang
void sayHello(String fristName,  //function parameter
 [String? lastName,             //optional function
  String middleName = ''       //default value
  ]){
print('Hello $fristName $lastName $middleName');
}

void main(){
  sayHello('ahmda');
  sayHello('Muhammad', 'rifqi');
}