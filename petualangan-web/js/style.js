

const TimA = document.querySelector("#skor-tim-a");
TimA.innerHTML = "15";
        
const judul = document.querySelector("#judul");
judul.style.color ="blue";
judul.style.textAlign="center"

const TimB = document.querySelector("#skor-tim-b");
TimB.innerHTML = "10";

const lampu = document.querySelector("#lampu-ajaib");
 
lampu.style.backgroundColor = "yellow";
lampu.style.color = "black";
lampu.style.borderColor = "orange";

lampu.innerHTML = "Lampu Menyala!";

const tombolMode = document.querySelector("#tombol-mode");

tombolMode.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

const kotakInteraktif = document.querySelector("#kotak-interaktif");

kotakInteraktif.addEventListener("mouseover", function() {
  kotakInteraktif.style.backgroundColor = "orangered";
  kotakInteraktif.innerHTML = "Wow, berhasil!";
});

kotakInteraktif.addEventListener("mouseout", function() {
  kotakInteraktif.style.backgroundColor = "lightblue";
  kotakInteraktif.innerHTML = "Arahkan Mouse!";
});