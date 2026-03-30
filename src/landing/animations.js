// Animation utilities for Landing page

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
        entry.target.classList.add('visible');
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

// Initialize all animations
export function initAllAnimations() {
  initScrollAnimations();
  initImageLoadAnimations();
}
