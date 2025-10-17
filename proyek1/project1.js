
      const tombolMode = document.querySelector("#tombol-mode");
      const body = document.body;("body")

      tombolMode.addEventListener("click",  function()  {
      
        document.body.classList.toggle("dark-mode");

        const isDarkMode = body.classList.contains("dark-mode");
        if (isDarkMode) {
          tombolMode.innerHTML = "Dark Mode";
        } else {
          tombolMode.innerHTML = "Light Mode";
        }
      });
    
