/* Custom Cyber Electronics Interactions */

const initCustomInteractions = () => {
  // ==========================================
  // 1. Dynamic Cinematic Glow Cursor Tracking
  // ==========================================
  const cursor = document.getElementById('custom-cursor-glow');
  if (cursor) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Lerp algorithm for buttery smooth custom follow cursor (10% lag factor)
    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.1;
      cursorY += (mouseY - cursorY) * 0.1;

      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;

      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  // ==========================================
  // 2. Automated 2-Second Slideshow Timing Override
  // ==========================================
  const enforceSlideshowAutoplay = () => {
    const slideshows = document.querySelectorAll('slideshow-component');
    slideshows.forEach(slideshow => {
      // If slideshow has autoplay enabled or is the main hero slide, force 2 seconds
      if (slideshow.getAttribute('autoplay') !== '2') {
        slideshow.setAttribute('autoplay', '2');
        
        // Re-trigger playback with new 2000ms timing if the slideshow API is active
        if (typeof slideshow.suspend === 'function' && typeof slideshow.play === 'function') {
          slideshow.suspend();
          slideshow.play(2000);
        }
      }
    });
  };

  // Run on load and set up an observer to catch lazy-hydrated components
  enforceSlideshowAutoplay();
  setTimeout(enforceSlideshowAutoplay, 800); // Failsafe delay

  const slideshowObserver = new MutationObserver(enforceSlideshowAutoplay);
  slideshowObserver.observe(document.body, { childList: true, subtree: true });

  // ==========================================
  // 3. Dynamic Tech Hardware Specs Injector
  // ==========================================
  const addSpecsOverlays = () => {
    // Target any product cards rendered by the theme
    const cards = document.querySelectorAll('.product-card, .card, .product-card-component');
    const mockSpecs = [
      ['165Hz Display', 'RTX 5090'],
      ['ANC Spatial', '50hr Battery'],
      ['Custom OLED', 'Magnetic Key'],
      ['AMOLED Dial', 'Carbon Frame'],
      ['Wi-Fi 7 Hub', '10G Ethernet'],
      ['Liquid Cooled', 'Core i9 Black']
    ];

    cards.forEach((card, index) => {
      // Skip if already injected
      if (card.querySelector('.card-specs-overlay')) return;

      const specs = mockSpecs[index % mockSpecs.length];
      const overlay = document.createElement('div');
      overlay.className = 'card-specs-overlay';
      overlay.innerHTML = `
        <span class="card-specs-tag">${specs[0]}</span>
        <span class="card-specs-tag" style="color: #8a2be2; border-color: rgba(138, 43, 226, 0.35); background: rgba(138, 43, 226, 0.05);">${specs[1]}</span>
      `;

      // Find suitable container to attach overlay inside the card (e.g. image section or top body)
      const mediaContainer = card.querySelector('.card-gallery, .card-media, .media, .product-card__image-wrapper, .card__media') || card;
      if (mediaContainer) {
        mediaContainer.style.position = 'relative';
        mediaContainer.style.overflow = 'hidden';
        mediaContainer.appendChild(overlay);
      }
    });
  };

  // Run card specs injection immediately and continuously observe for search/filtering loads
  addSpecsOverlays();
  setTimeout(addSpecsOverlays, 1000);

  const cardsObserver = new MutationObserver(addSpecsOverlays);
  cardsObserver.observe(document.body, { childList: true, subtree: true });
};

// Robust browser execution: trigger immediately if page is already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCustomInteractions);
} else {
  initCustomInteractions();
}
