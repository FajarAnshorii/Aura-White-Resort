import { amenitiesData } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('amenities-container');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Render amenities initially
  renderAmenities('all');

  // Filtering logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      renderAmenities(filterValue);
    });
  });

  function renderAmenities(filter) {
    container.innerHTML = '';
    
    const filteredData = filter === 'all' 
      ? amenitiesData 
      : amenitiesData.filter(amenity => amenity.category === filter);

    filteredData.forEach((amenity, index) => {
      const delayClass = `delay-${index % 3}`; 
      
      const card = document.createElement('a');
      card.href = `/amenity-detail.html?id=${amenity.id}`;
      // Re-use room-card classes for consistency
      card.className = `room-card fade-up room-item ${delayClass}`;
      card.setAttribute('data-category', amenity.category);
      card.style.display = 'block';
      card.style.animation = 'fadeInUp 0.6s ease forwards';
      card.style.textDecoration = 'none';
      card.style.color = 'inherit';

      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${amenity.image}" alt="${amenity.name}">
        </div>
        <div class="room-info">
          <span class="room-category">${amenity.category}</span>
          <h3>${amenity.name}</h3>
          <p>${amenity.shortDesc}</p>
          <div class="room-price" style="font-size: 1rem; margin-top: 1rem; color: var(--color-dark);">
            <span style="font-weight: 600;">Hours:</span> ${amenity.hours}
          </div>
        </div>
      `;

      container.appendChild(card);
    });
  }
});
