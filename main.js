document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================
       1. NAVEGACIÓN Y EFECTOS GLOBALES
       ========================================== */
  const initMenu = () => {
    const burgerMenu = document.querySelector(".burger-menu");
    const navLinks = document.querySelector(".nav-links");
    const nav = document.getElementById("navbar");
    const progressBar = document.getElementById("scrollProgress");
    const reveals = document.querySelectorAll(".reveal");

    // Toggle Menú Móvil
    burgerMenu.addEventListener("click", () =>
      navLinks.classList.toggle("nav-active"),
    );
    navLinks.addEventListener("click", () =>
      navLinks.classList.remove("nav-active"),
    );

    // Efectos de Scroll
    window.addEventListener("scroll", () => {
      // Efecto Glassmorphism
      if (window.scrollY > 50) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");

      // Barra de progreso
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      if (progressBar)
        progressBar.style.width = `${(window.scrollY / totalHeight) * 100}%`;

      // Efecto Reveal en Cascada
      const windowHeight = window.innerHeight;
      reveals.forEach((element) => {
        if (element.getBoundingClientRect().top < windowHeight - 100) {
          element.classList.add("active");
          element.querySelectorAll(".stagger-item").forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.15}s`;
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
          });
        }
      });
    });

    window.dispatchEvent(new Event("scroll"));
  };

  /* ==========================================
       2. LÓGICA DEL CARRUSEL IRROMPIBLE
       ========================================== */
  const initCarousel = (trackId, prevBtnId, nextBtnId) => {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);

    if (!track || !prevBtn || !nextBtn) return;

    const slides = Array.from(track.children);
    let currentIndex = 0;

    const updateCarousel = () => {
      // Obtenemos el ancho exacto del slide más el espacio (gap de 30px definido en CSS)
      const slideWidth = slides[0].getBoundingClientRect().width;
      const gap = 30;
      const moveDistance = slideWidth + gap;

      // Calculamos cuántos elementos entran en la pantalla actual
      const trackWidth = track.parentElement.offsetWidth;
      const visibleItems = Math.round(trackWidth / moveDistance) || 1;

      // Límite máximo para no pasar de largo
      const maxIndex = slides.length - visibleItems;

      // Restricción de límites
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      track.style.transform = `translateX(-${currentIndex * moveDistance}px)`;

      // Efecto visual en los botones
      prevBtn.style.opacity = currentIndex === 0 ? "0.3" : "1";
      prevBtn.style.pointerEvents = currentIndex === 0 ? "none" : "auto";

      nextBtn.style.opacity = currentIndex === maxIndex ? "0.3" : "1";
      nextBtn.style.pointerEvents = currentIndex === maxIndex ? "none" : "auto";
    };

    nextBtn.addEventListener("click", () => {
      currentIndex++;
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      currentIndex--;
      updateCarousel();
    });

    // Evento que recalcula si rotas el teléfono o reduces la ventana
    window.addEventListener("resize", () => {
      currentIndex = 0; // Reinicia la vista al cambiar tamaño para evitar desfases
      updateCarousel();
    });

    // Disparo inicial
    updateCarousel();
  };

  /* ==========================================
       3. MEGA FOOTER (Año Dinámico)
       ========================================== */
  const initFooter = () => {
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear(); // Toma el año 2026 automáticamente
    }
  };

  /* ==========================================
       INICIALIZACIÓN
       ========================================== */
  initMenu();
  initFooter();

  // Iniciar los 3 carruseles dinámicos
  initCarousel("servicesTrack", "prevService", "nextService");
  initCarousel("casesTrack", "prevCase", "nextCase");
  initCarousel("testiTrack", "prevTesti", "nextTesti");
});
