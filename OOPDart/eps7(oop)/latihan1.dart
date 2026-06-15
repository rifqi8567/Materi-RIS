class teman {
String nama_teman;
int umur_teman;

teman(this.nama_teman, this.umur_teman);

void umur(){
  print("teman ku $nama_teman berumur $umur_teman tahun");
}
}

void main () {
 var data =teman('budi', 20);
 data.umur();
}