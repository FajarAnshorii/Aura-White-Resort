import { roomsData } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('rooms-container');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Check for search parameters from home page
  const params = new URLSearchParams(window.location.search);
  const checkin = params.get('checkin');
  const checkout = params.get('checkout');
  const guests = params.get('guests');
  
  let queryString = '';
  if (checkin && checkout && guests) {
    queryString = `&checkin=${checkin}&checkout=${checkout}&guests=${guests}`;
    
    // Create an availability banner
    const banner = document.createElement('div');
    banner.className = 'glass';
    banner.style.padding = '1.5rem 2rem';
    banner.style.marginBottom = '3rem';
    banner.style.borderRadius = '12px';
    banner.style.textAlign = 'center';
    banner.style.animation = 'fadeInUp 0.6s ease forwards';
    banner.innerHTML = `<span style="font-size: 1.1rem; color: var(--color-dark);"><strong>Search Results:</strong> Showing available rooms for <strong>${guests}</strong> guest(s) from <strong>${checkin}</strong> to <strong>${checkout}</strong>. Please select your preferred room below.</span>`;
    
    // Insert banner right before the filter section or container
    const filterSection = document.querySelector('.filter-section');
    if (filterSection) {
      filterSection.parentNode.insertBefore(banner, filterSection.nextSibling);
    } else {
      container.parentNode.insertBefore(banner, container);
    }
  }

  // Render rooms initially
  renderRooms('all');

  // Filtering logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      renderRooms(filterValue);
    });
  });

  function renderRooms(filter) {
    // Clear container
    container.innerHTML = '';
    
    // Filter data
    const filteredData = filter === 'all' 
      ? roomsData 
      : roomsData.filter(room => room.category === filter);

    // Create elements
    filteredData.forEach((room, index) => {
      // Assign an incremental delay for staggered animation
      const delayClass = `delay-${index % 3}`; 
      
      const card = document.createElement('a');
      card.href = `/room-detail.html?id=${room.id}${queryString}`;
      card.className = `room-card fade-up room-item ${delayClass}`;
      card.setAttribute('data-category', room.category);
      card.style.display = 'block';
      card.style.animation = 'fadeInUp 0.6s ease forwards';
      card.style.textDecoration = 'none';
      card.style.color = 'inherit';

      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${room.image}" alt="${room.name}">
        </div>
        <div class="room-info">
          <span class="room-category">${room.category}</span>
          <h3>${room.name}</h3>
          <p>${room.shortDesc}</p>
          <div class="room-price">Rp ${room.price.toLocaleString('id-ID')} <span>/ night</span></div>
        </div>
      `;

      container.appendChild(card);
    });
  }
});
