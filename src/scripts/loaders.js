// import semua html secara manual
import headerHtml from '../components/header.html?raw'
import sliderHtml from '../components/slider.html?raw'
import registrationHtml from '../components/registration.html?raw'
import offerHtml from '../components/offer.html?raw'
import testimonialHtml from '../components/testimonial.html?raw'
import footerHtml from '../components/footer.html?raw'

const htmlMapping = {
  '/src/components/header.html': headerHtml,
  '/src/components/slider.html': sliderHtml,
  '/src/components/registration.html': registrationHtml,
  '/src/components/offer.html': offerHtml,
  '/src/components/testimonial.html': testimonialHtml,
  '/src/components/footer.html': footerHtml
}

export async function loadComponent(elementId, componentPath) {
  try {
    // Ambil string pada file HTML  mapping
    const html = htmlMapping[componentPath]
    
    if (!html) {
      throw new Error(`Path ${componentPath} tidak terdaftar di mapping`)
    }
    
    const element = document.getElementById(elementId)
    if (element) {
      element.innerHTML = html
      console.log(`Loaded component: ${elementId}`)
      return true
    } else {
      console.error(`Element #${elementId} not found`)
      return false
    }
  } catch (error) {
    console.error(`Error loading ${elementId}:`, error)
    return false
  }
}

export async function loadComponents() {
  const components = [
    { id: 'header', path: '/src/components/header.html' },
    { id: 'slider', path: '/src/components/slider.html' },
    { id: 'registration', path: '/src/components/registration.html' },
    { id: 'offer', path: '/src/components/offer.html' },
    { id: 'testimonial', path: '/src/components/testimonial.html' },
    { id: 'footer', path: '/src/components/footer.html' }
  ]

  const promises = components.map(comp => loadComponent(comp.id, comp.path))
  await Promise.all(promises)
}