
      // --- LOGIKA JAVASCRIPT ---

      // 1. Pilih elemen yang dibutuhkan
      const tombolMode = document.querySelector("#tombol-mode");
      const body = document.body;("body")

      // 2. Tambahkan event listener pada tombol
      tombolMode.addEventListener("click",  function()  {
        // 3. Toggle class 'dark-mode' pada body
        document.body.classList.toggle("dark-mode");

        // (Opsional) Ubah teks tombol berdasarkan mode saat ini
        const isDarkMode = body.classList.contains("dark-mode");
        if (isDarkMode) {
          tombolMode.innerHTML = "Dark Mode";
        } else {
          tombolMode.innerHTML = "Light Mode";
        }
      });
    
//  <script>
//     const tombolMode = document.querySelector("#tombol-mode");
//     const body = document.querySelector("body");

//     tombolMode.addEventListener("click", () => {
//       body.classList.toggle("dark-mode");
//       if (body.classList.contains("dark-mode")) {
//         tombolMode.textContent = "Light Mode";
//       } else {
//         tombolMode.textContent = "Dark Mode";
//       }
//     });
//   </script>


// const tombolMode = document.querySelector("#tombol-mode");

// tombolMode.addEventListener("click", function() {
//     document.body.classList.toggle("dark-mode");
// });