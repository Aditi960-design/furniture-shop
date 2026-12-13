(() => {
      const slides = document.getElementById("slides");
      const items = slides.querySelectorAll(".slide");
      const previous = document.getElementById("previous");
      const next = document.getElementById("next");
      let current = 0;
      let timer;

      function showSlide(index) {
        current = (index + items.length) % items.length;
        slides.style.transform = `translateX(-${current * 100}%)`;
      }
      function restartTimer() {
        clearInterval(timer);
        timer = setInterval(() => showSlide(current + 1), 5000);
      }

      previous.addEventListener("click", () => {
        showSlide(current - 1);
        restartTimer();
      });
      next.addEventListener("click", () => {
        showSlide(current + 1);
        restartTimer();
      });

      document.getElementById("year").textContent = new Date().getFullYear();
      showSlide(0);
      restartTimer();
    })();