// Script for The Clean Eating Cookbook landing page
document.addEventListener('DOMContentLoaded', function() {
  // Header scroll effect
  const header = document.getElementById('header');

  function handleScroll() {
    const isScrolled = window.scrollY > 50;

    if (isScrolled) {
      header.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm');
      header.classList.remove('bg-transparent');
      header.querySelector('.container').classList.add('py-3');
      header.querySelector('.container').classList.remove('py-6');
    } else {
      header.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm');
      header.classList.add('bg-transparent');
      header.querySelector('.container').classList.remove('py-3');
      header.querySelector('.container').classList.add('py-6');
    }
  }

  // Attach scroll event listener
  window.addEventListener('scroll', handleScroll);

  // Initialize scroll state on page load
  handleScroll();

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Add any additional interactivity here

  // Example: Add click tracking or analytics if needed
  const ctaButtons = document.querySelectorAll('a[href*="payhip.com"]');
  ctaButtons.forEach(button => {
    button.addEventListener('click', function() {
      // You could add analytics tracking here
      console.log('CTA clicked:', this.textContent.trim());
    });
  });

  // Mobile menu toggle (if you want to add a mobile menu later)
  // This is optional but could be useful for a hamburger menu
  function initMobileMenu() {
    // Add mobile menu functionality if needed
  }

  // Initialize any other features
  initMobileMenu();
});
