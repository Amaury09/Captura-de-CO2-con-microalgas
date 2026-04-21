/* === ARCHIVO app.js DEFINITIVO === */

document.addEventListener('DOMContentLoaded', () => {

  // --- ELEMENTOS DEL DOM ---
  const landing = document.getElementById('landing');
  const startBtn = document.getElementById('startBtn');
  const carousel = document.getElementById('carousel');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const projectionSlider = document.getElementById('projection');
  
  // Estado del carrusel
  let currentSlide = 0;
  const totalSlides = slides.length;

  // Modales
  const modals = document.querySelectorAll('.modal');
  const infoModal = document.getElementById('info-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalText = document.getElementById('modal-text');
  const modalIconContainer = document.getElementById('modal-icon-container');
  const closeButtons = document.querySelectorAll('.close-modal');

  // Datos dinámicos para el modal genérico (Burbujas Slide 1)
  const modalData = {
    'icon-light': {
      title: "Biocombustible",
      text: "Las microalgas son una fuente prometedora de energía limpia. Al procesar su biomasa, podemos extraer lípidos (grasas) que se convierten en biodiésel sostenible, ayudando a reducir la dependencia de los combustibles fósiles.",
      iconUrl: "images/Biocombustible.png"
    },
    'icon-co2': {
      title: "Suplemento Nutricional",
      text: "Ciertas microalgas, como Spirulina o Chlorella, son superalimentos. Son ricas en proteínas de alta calidad, vitaminas y minerales. Se procesan en polvo o cápsulas como suplementos para una dieta más completa.",
      iconUrl: "images/suplemento.png"
    },
    'icon-air': {
      title: "Pigmento Natural",
      text: "Las algas producen pigmentos valiosos como la clorofila (verde) y la astaxantina (rojo). Estos se usan como colorantes naturales y antioxidantes en la industria alimentaria, cosmética y farmacéutica.",
      iconUrl: "images/pigmento-verde.png"
    },
    'icon-temp': {
      title: "Generación de Oxígeno (O₂)",
      text: "A través de la fotosíntesis, las microalgas consumen CO₂ y liberan grandes cantidades de oxígeno puro al aire. Este proceso es vital para purificar la atmósfera y combatir el cambio climático.",
      iconUrl: "images/o2.png"
    }
  };

  // --- FUNCIONES DE NAVEGACIÓN DEL CARRUSEL ---

  // Función principal para mostrar una slide específica
  function showSlide(n) {
    // Asegurar índice circular (vuelve al inicio si pasa del final y viceversa)
    currentSlide = (n + totalSlides) % totalSlides;
    
    // Desplazar el contenedor del carrusel con la transición CSS
    carousel.style.transform = `translateX(-${currentSlide * 100}vw)`;
    
    // Actualizar clases activas para activar animaciones de entrada en la slide actual
    slides.forEach((slide, i) => {
      slide.classList.toggle('active-slide', i === currentSlide);
    });
  }

  // Funciones de navegación relativa
  function nextSlide() { showSlide(currentSlide + 1); }
  function prevSlide() { showSlide(currentSlide - 1); }

  // --- FUNCIONES DE GESTIÓN DE MODALES ---

  // Abrir un modal específico
  function openModal(modalElement) {
    modalElement.classList.add('active');
    // Bloquear scroll de fondo para celulares
    document.body.style.overflow = 'hidden'; 
  }

  // Cerrar todos los modales abiertos
  function closeAllModales() {
    modals.forEach(modal => modal.classList.remove('active'));
    // Reactivar scroll de fondo
    document.body.style.overflow = ''; 
  }

  // --- LÓGICA CO2 (Slide 3) ---

  // Carga inicial y simulación de datos
  async function loadCO2Data() {
    // Simulación. En producción real, usar fetch('data.json') u otra API.
    const dataSimulada = { co2Actual: 1270 };
    animateCounter(dataSimulada.co2Actual);
    updateEquivalences(dataSimulada.co2Actual);
  }

  // Animación del contador de números (efecto "slots")
  function animateCounter(target) {
    const counterEl = document.getElementById('co2Counter');
    if (!counterEl) return;
    
    let current = 0;
    const duration = 2000; // ms de duración de la animación
    const frameRate = 1000 / 60; // 60 fps aprox
    const totalFrames = Math.round(duration / frameRate);
    const increment = target / totalFrames;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        // Formatear número con separador de miles
        counterEl.textContent = target.toLocaleString('es-ES'); 
        clearInterval(timer);
      } else {
        counterEl.textContent = Math.floor(current).toLocaleString('es-ES');
      }
    }, frameRate);
  }

  // Actualizar las equivalencias visuales (árboles y coches)
  function updateEquivalences(co2kg) {
    const treesSpan = document.getElementById('trees');
    const carsSpan = document.getElementById('cars');
    // Fórmulas simuladas aproximadas: 1 árbol absorbe ~21kg CO₂/año. 1km coche emite ~0.12kg.
    if (treesSpan) treesSpan.textContent = Math.round(co2kg / 21).toLocaleString('es-ES');
    if (carsSpan) carsSpan.textContent = Math.round(co2kg / 0.12).toLocaleString('es-ES');
  }

  // --- EVENT LISTENERS (Manejadores de eventos) ---

  // 1. Lógica de Inicio (Landing)
  startBtn.addEventListener('click', () => {
    // Ocultar landing con transición CSS
    landing.classList.add('hidden');
    // Esperar a la transición CSS antes de quitar el elemento del layout
    setTimeout(() => landing.style.display = 'none', 600);
    // Mostrar primera slide e iniciar contador
    showSlide(0); 
    loadCO2Data(); 
  });

  // 2. Navegación por Flechas y Teclado
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  document.addEventListener('keydown', (e) => {
    if (landing.classList.contains('hidden')) { // Solo si ya iniciamos
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    }
  });

  // 3. Navegación Táctil (Soporte para Swipe en celulares)
  let touchstartX = 0;
  carousel.addEventListener('touchstart', e => touchstartX = e.changedTouches[0].screenX, false);
  carousel.addEventListener('touchend', e => {
    let touchendX = e.changedTouches[0].screenX;
    const swipeThreshold = 50; // Píxeles mínimos para considerar swipe
    if (touchendX < touchstartX - swipeThreshold) nextSlide(); // Swipe izquierda -> siguiente
    if (touchendX > touchstartX + swipeThreshold) prevSlide(); // Swipe derecha -> anterior
  }, false);

  // 4. Lógica de Modales

  // Burbujas Slide 1 (Modal Dinámico)
  document.querySelectorAll('#carousel .slide:nth-child(1) .bubble').forEach(b => {
    b.addEventListener('click', (e) => {
      // Pequeño feedback visual de click (animación de agrandado)
      b.style.transform = 'scale(1.5)';
      setTimeout(() => b.style.transform = '', 300);
      
      const iconId = e.currentTarget.id;
      const data = modalData[iconId];
      if (data) {
        // Cargar datos en el modal existente
        modalIconContainer.innerHTML = `<img src="${data.iconUrl}" alt="${data.title}">`;
        modalTitle.textContent = data.title;
        modalText.textContent = data.text;
        openModal(infoModal);
      }
    });
  });

  // Aliados Slide 2 (Triggers estáticos de modal)
  document.querySelectorAll('.modal-trigger').forEach(trigger => {
    trigger.addEventListener('click', function() {
      // Feedback visual de click
      this.style.transform = 'scale(1.5)';
      setTimeout(() => this.style.transform = '', 300);
      
      const modalId = this.dataset.modal; // data-modal="..."
      const targetModal = document.getElementById(modalId);
      if (targetModal) openModal(targetModal);
    });
  });

  // Eventos comunes para cerrar modales
  closeButtons.forEach(btn => btn.addEventListener('click', closeAllModales));
  
  // Cerrar al hacer click fuera del contenido blanco del modal
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) closeAllModales();
  });

  // Cerrar con tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModales();
  });

  // 5. Slider de Proyección (Slide 3)
  if (projectionSlider) {
    projectionSlider.addEventListener('input', e => {
      const label = document.getElementById('monthsLabel');
      if (label) {
        // Actualizar etiqueta: singular ("1 mes") o plural ("X meses")
        label.textContent = e.target.value == 1 ? '1 mes' : `${e.target.value} meses`;
      }
      // Aquí se podría añadir lógica para recalcular y reanimar la proyección del contador
    });
  }

});