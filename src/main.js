// Import CSS yang ada
import './styles/style.css'
import './styles/responsive.css'

// Import semua mode pada script
import { loadComponents } from './scripts/loaders.js'
import { initCarousel } from './scripts/carousel.js'
import { getCurrentYear } from './scripts/utils.js'

// Fungsi pemicu hamburger -> sepuya bisa dibungkus lebih rapi
function setupHamburger() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  if (navbarToggler) {
    // Bersihkan listener lama (jika ada) untuk mencegah double klik bug
    navbarToggler.replaceWith(navbarToggler.cloneNode(true));
    
    // Ambil ulang elemen fresh setelah di-clone
    const freshToggler = document.querySelector('.navbar-toggler');
    
    freshToggler.addEventListener('click', function () {
      const targetId = this.getAttribute('data-bs-target');
      const targetMenu = document.querySelector(targetId);
      
      if (targetMenu) {
        targetMenu.classList.toggle('show');
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
      }
    });
  } else {
    console.warn('Warning: .navbar-toggler tidak ditemukan di DOM.');
  }
}

// Initialize app
async function init() {
  console.log('Initializing UBAYA Landing Page...')
  
  // Muat HTML komponen secara lokal via vite build
  loadComponents()
  
  // 2. muat event listener hamburger pada html supaya bisa di manupulasi DOM
  setupHamburger()
  
  // Initialize features lainnya
  getCurrentYear()
  initCarousel()
  
  // Initialize Google Maps (jika elemen ada)
  if (typeof google !== 'undefined' && document.getElementById('googleMap')) {
    const mapProp = {
      center: new google.maps.LatLng(-7.275727, 112.795043),
      zoom: 15,
    }
    new google.maps.Map(document.getElementById('googleMap'), mapProp)
  }
  
  console.log('App initialized successfully!')
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}

// Export untuk Google Maps callback global window
window.myMap = function() {
  if (typeof google !== 'undefined') {
    const mapProp = {
      center: new google.maps.LatLng(-7.275727, 112.795043), // Koordinat UBAYA
      zoom: 15,
    }
    const mapElement = document.getElementById('googleMap')
    if (mapElement) {
      new google.maps.Map(mapElement, mapProp)
    }
  }
}