export function initCarousel() {
  const heroCarouselEl = document.getElementById('heroCarousel')
  
  if (heroCarouselEl) {
    const items = Array.from(heroCarouselEl.querySelectorAll('.carousel-item'))
    const indicators = Array.from(heroCarouselEl.querySelectorAll('.carousel-indicators li'))
    const prevBtn = heroCarouselEl.querySelector('.carousel-control-prev')
    const nextBtn = heroCarouselEl.querySelector('.carousel-control-next')
    
    let currentIndex = 0
    let interval = null
    const intervalTime = 5000

    // CRITICAL: Force update all items
    function updateSlides(newIndex) {
      items.forEach((item, index) => {
        if (index === newIndex) {
          item.classList.add('active')
          item.style.display = 'block'
        } else {
          item.classList.remove('active')
          item.style.display = 'none'
        }
      })
      
      indicators.forEach((indicator, index) => {
        if (index === newIndex) {
          indicator.classList.add('active')
        } else {
          indicator.classList.remove('active')
        }
      })
      
      currentIndex = newIndex
    }

    function next() {
      const newIndex = (currentIndex + 1) % items.length
      updateSlides(newIndex)
    }

    function prev() {
      const newIndex = (currentIndex - 1 + items.length) % items.length
      updateSlides(newIndex)
    }

    function startAutoplay() {
      if (interval) clearInterval(interval)
      interval = setInterval(next, intervalTime)
    }

    function pauseAutoplay() {
      if (interval) {
        clearInterval(interval)
        interval = null
      }
    }

    // Event listeners
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prev()
        pauseAutoplay()
        startAutoplay()
      })
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        next()
        pauseAutoplay()
        startAutoplay()
      })
    }

    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        updateSlides(index)
        pauseAutoplay()
        startAutoplay()
      })
    })

    heroCarouselEl.addEventListener('mouseenter', pauseAutoplay)
    heroCarouselEl.addEventListener('mouseleave', startAutoplay)

    // CRITICAL: Initialize with force update
    updateSlides(0)
    startAutoplay()

    console.log('✅ Carousel initialized with force hide/show')
  }

  // Owl Carousel untuk testimonial
  const checkOwlDeps = setInterval(() => {
    if (typeof $ !== 'undefined' && $.fn.owlCarousel) {
      clearInterval(checkOwlDeps)
      
      if ($('.client_owl-carousel').length) {
        $('.client_owl-carousel').owlCarousel({
          loop: true,
          margin: 20,
          dots: true,
          nav: false,
          autoplay: true,
          autoplayHoverPause: true,
          responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1000: { items: 3 }
          }
        })
        console.log('✅ Owl Carousel initialized')
      }
    }
  }, 100)
  
  setTimeout(() => clearInterval(checkOwlDeps), 5000)
}