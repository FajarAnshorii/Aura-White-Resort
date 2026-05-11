import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll animations using IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll('.fade-up');
  fadeElements.forEach(el => {
    observer.observe(el);
  });

  // 2. Set default dates in booking form
  const checkinInput = document.getElementById('checkin');
  const checkoutInput = document.getElementById('checkout');
  
  if (checkinInput && checkoutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    checkinInput.valueAsDate = today;
    checkoutInput.valueAsDate = tomorrow;
    
    // Ensure check-out is always after check-in
    checkinInput.addEventListener('change', (e) => {
      const selectedDate = new Date(e.target.value);
      const nextDay = new Date(selectedDate);
      nextDay.setDate(nextDay.getDate() + 1);
      
      if (new Date(checkoutInput.value) <= selectedDate) {
        checkoutInput.valueAsDate = nextDay;
      }
      checkoutInput.min = nextDay.toISOString().split('T')[0];
    });
    
    checkoutInput.min = tomorrow.toISOString().split('T')[0];
  }

  // 3. Form Submission
  const form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      
      btn.textContent = 'Processing...';
      btn.disabled = true;
      
      // Simulate checking availability, then redirect to rooms page
      setTimeout(() => {
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const guests = document.getElementById('guests').value;
        
        window.location.href = `/rooms.html?checkin=${checkin}&checkout=${checkout}&guests=${guests}`;
      }, 800);
    });
  }

  // 4. Navbar shrink on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.padding = '1rem 5%';
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
    } else {
      navbar.style.padding = '1.5rem 5%';
      navbar.style.background = 'var(--glass-bg)';
      navbar.style.boxShadow = 'var(--glass-shadow)';
    }
  });

  // Auth State UI Update
  const user = localStorage.getItem('aura_user');
  if (user) {
    const loginLinks = document.querySelectorAll('a[href="/login.html"]');
    loginLinks.forEach(link => {
      const username = user.split('@')[0].charAt(0).toUpperCase() + user.split('@')[0].slice(1);
      
      // Create a container for User + Logout
      const authContainer = document.createElement('div');
      authContainer.style.display = 'flex';
      authContainer.style.alignItems = 'center';
      authContainer.style.gap = '1rem';
      
      authContainer.innerHTML = `
        <span style="font-weight: 600; color: var(--color-primary);">Hi, ${username}</span>
        <button id="logout-btn" class="btn-outline" style="padding: 0.5rem 1rem; font-size: 0.9rem;">Logout</button>
      `;
      
      link.parentNode.replaceChild(authContainer, link);
      
      document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('aura_user');
        window.location.reload();
      });
    });
  }
});
