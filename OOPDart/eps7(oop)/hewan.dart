//polymorphism
class Hewan {
  void bersuara (){
    print(' bagaimana hewan bersuara ??');
  }
}

class Kucing extends Hewan {
    @override      // override = menimpakan method bersuara dari class hewan
  void bersuara(){
    print(' kucing : meong....meong');
  }
}
class Kambing extends Hewan {
    @override      
  void bersuara(){
    print(' mbek....mbek');
  }
}

class Burung extends Hewan {
  @override
  void bersuara () {
    print ('kuku kaka ku ...');
  }
}