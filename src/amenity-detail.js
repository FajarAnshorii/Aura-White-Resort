import { amenitiesData } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const amenityId = params.get('id');
  const container = document.getElementById('detail-container');

  if (!amenityId) {
    container.innerHTML = `<h2>Amenity not found. <a href="/amenities.html">Go back to amenities</a></h2>`;
    return;
  }

  const amenity = amenitiesData.find(a => a.id === amenityId);

  if (!amenity) {
    container.innerHTML = `<h2>Amenity not found. <a href="/amenities.html">Go back to amenities</a></h2>`;
    return;
  }

  document.title = `${amenity.name} - Aura White`;

  // Render detail view (Reusing the same CSS classes as room detail)
  container.innerHTML = `
    <div class="detail-grid">
      <div class="detail-image" style="animation: fadeInUp 0.8s ease forwards;">
        <img src="${amenity.image}" alt="${amenity.name}">
      </div>
      <div class="detail-content delay-1" style="animation: fadeInUp 0.8s ease forwards; animation-delay: 0.2s; opacity: 0;">
        <span class="room-category" style="text-transform: uppercase;">${amenity.category}</span>
        <h1>${amenity.name}</h1>
        <div class="room-price" style="font-size: 1.2rem; margin-bottom: 1.5rem; color: var(--color-dark);">
          <span style="font-weight: 600;">Operating Hours:</span> ${amenity.hours}
        </div>
        
        <p class="long-desc">${amenity.longDesc}</p>
        
        <div class="amenities-list">
          <h3>Highlights & Features</h3>
          <ul>
            ${amenity.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>

        <button class="btn-primary" style="margin-top: 2rem; max-width: 300px;" id="inquire-btn">
          Inquire / Book Session
        </button>
      </div>
    </div>
  `;

  const inquireBtn = document.getElementById('inquire-btn');
  inquireBtn.addEventListener('click', () => {
    window.location.href = `/inquire.html?id=${amenity.id}`;
  });
});
