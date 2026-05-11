import { roomsData } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const roomId = params.get('id');
  const container = document.getElementById('detail-container');

  if (!roomId) {
    container.innerHTML = `<h2>Room not found. <a href="/rooms.html">Go back to rooms</a></h2>`;
    return;
  }

  const room = roomsData.find(r => r.id === roomId);

  if (!room) {
    container.innerHTML = `<h2>Room not found. <a href="/rooms.html">Go back to rooms</a></h2>`;
    return;
  }

  document.title = `${room.name} - Aura White`;

  // Render detail view
  container.innerHTML = `
    <div class="detail-grid">
      <div class="detail-image" style="animation: fadeInUp 0.8s ease forwards;">
        <img src="${room.image}" alt="${room.name}">
      </div>
      <div class="detail-content delay-1" style="animation: fadeInUp 0.8s ease forwards; animation-delay: 0.2s; opacity: 0;">
        <span class="room-category">${room.category}</span>
        <h1>${room.name}</h1>
        <div class="room-price" style="font-size: 2rem; margin-bottom: 1.5rem;">
          Rp ${room.price.toLocaleString('id-ID')} <span>/ night</span>
        </div>
        
        <p class="long-desc">${room.longDesc}</p>
        
        <div class="amenities-list">
          <h3>Room Amenities</h3>
          <ul>
            ${room.amenities.map(amenity => `<li>${amenity}</li>`).join('')}
          </ul>
        </div>

        <button class="btn-primary" style="margin-top: 2rem; max-width: 300px;" id="book-btn">
          Book This Room
        </button>
      </div>
    </div>
  `;

  // Forward parameters to booking page
  const checkin = params.get('checkin');
  const checkout = params.get('checkout');
  const guests = params.get('guests');
  
  let bookingUrl = `/booking.html?id=${room.id}`;
  if (checkin && checkout && guests) {
    bookingUrl += `&checkin=${checkin}&checkout=${checkout}&guests=${guests}`;
  }

  const bookBtn = document.getElementById('book-btn');
  bookBtn.addEventListener('click', () => {
    window.location.href = bookingUrl;
  });
});
