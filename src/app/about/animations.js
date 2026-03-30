// Animation utilities for About page

// Intersection Observer to trigger animations on scroll
export function initScrollAnimations() {
  // Only run on client side
  if (typeof window === 'undefined') return;
  
  // Wait for DOM to be fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupObservers);
  } else {
    setupObservers();
  }
}

function setupObservers() {
  const options = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.15 // trigger when 15% of element is visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animation is triggered, no need to observe anymore
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Observe all elements with reveal classes
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale'
  );
  
  revealElements.forEach(element => {
    observer.observe(element);
  });
}

// Image loading animation
export function initImageLoadAnimations() {
  if (typeof window === 'undefined') return;
  
  const images = document.querySelectorAll('.img-fade-in');
  
  images.forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
    }
  });
}

// Simple parallax effect
export function initParallax() {
  if (typeof window === 'undefined') return;
  
  const parallaxElements = document.querySelectorAll('.parallax');
  
  if (parallaxElements.length === 0) return;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.speed || 0.15;
      const yPos = -(scrollY * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// Initialize all animations
export function initAllAnimations() {
  initScrollAnimations();
  initImageLoadAnimations();
  initParallax();
}
