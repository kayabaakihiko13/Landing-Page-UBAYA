// Utility functions
export function getCurrentYear() {
  const yearElement = document.getElementById('displayYear')
  if (yearElement) {
    const currentYear = new Date().getFullYear()
    yearElement.textContent = currentYear
  }
}

export function smoothScroll(selector) {
  const element = document.querySelector(selector)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}