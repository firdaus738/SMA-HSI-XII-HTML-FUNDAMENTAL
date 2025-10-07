# 1. Impor "cetakan" Flask
from flask import Flask,render_template
# 2. Buat "objek" aplikasi dari cetakan tersebut
app = Flask(__name__)
# 3. Buat "alamat" atau "rute" untuk halaman utama
@app.route('/')
def halaman_utama():
 # 4. Tentukan apa yang harus ditampilkan di alamat ini
 return render_template('index.html')
# 5. (Opsional tapi bagus) Baris untuk menjalankan aplikasi
@app.route('/profil')
def halaman_profil():
 nama="firdaus"
 hobi="main bola"
 sekolah="SMAIT HSI"
 return render_template('profil.html',namaku=nama,hobiku=hobi,sekolahku=sekolah)


@app.route('/teman')
def halaman_teman():
 daftar_teman=["Atsal","Muadz","dafa","zeki","ahmed"]
 daftar_teman=["Atsal","Muadz","dafa","zeki","ahmed"]
 return render_template('teman.html',daftar=daftar_teman)


if __name__ == '__main__':
 app.run(debug=True)


