void main() {

  String firstName = 'ahmad';
  String lastName = "zaid";

  print(firstName + ' ' + lastName);
  print('$firstName $lastName');
  print(firstName);
  print(lastName);

  //string interpolation
  var fullName = '$firstName ${lastName}';
  print(fullName);

  //karakter back slash
  var text ='this is \'dart\' language';
  print(text);

  // penggabungan string

  var name1 = firstName + lastName;
  var name2 = 'ahmad' 'zaid';
  print(name1);
  print(name2);

  //multi line string

  var longText = '''
ini adalah
multi line
string
''';
  print(longText);
}