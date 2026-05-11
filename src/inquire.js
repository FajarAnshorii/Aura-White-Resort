import { amenitiesData } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const amenityId = params.get('id');
  const container = document.getElementById('inquire-container');

  if (!amenityId) {
    container.innerHTML = `<h2>No amenity selected. <a href="/amenities.html">Go back</a></h2>`;
    return;
  }

  const amenity = amenitiesData.find(a => a.id === amenityId);

  if (!amenity) {
    container.innerHTML = `<h2>Amenity not found. <a href="/amenities.html">Go back</a></h2>`;
    return;
  }

  document.title = `Reservation - ${amenity.name}`;

  const today = new Date();
  const formatDate = (date) => date.toISOString().split('T')[0];

  // We reuse the CSS classes from booking-form-wrapper
  container.innerHTML = `
    <!-- Form Section -->
    <div class="booking-form-wrapper glass">
      <h2>Guest Details</h2>
      <form id="inquiry-form">
        <div class="form-row">
          <div class="form-group">
            <label for="first-name">First Name</label>
            <input type="text" id="first-name" required placeholder="John">
          </div>
          <div class="form-group">
            <label for="last-name">Last Name</label>
            <input type="text" id="last-name" required placeholder="Doe">
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="email">Email Address</label>
            <input type="email" id="email" required placeholder="john@example.com">
          </div>
          <div class="form-group">
            <label for="room-number">Room Number (if checked in)</label>
            <input type="text" id="room-number" placeholder="e.g. 102">
          </div>
        </div>

        <h2 style="margin-top: 2rem;">Reservation Details</h2>
        <div class="form-row">
          <div class="form-group">
            <label for="visit-date">Preferred Date</label>
            <input type="date" id="visit-date" required value="${formatDate(today)}" min="${formatDate(today)}">
          </div>
          <div class="form-group">
            <label for="visit-time">Preferred Time</label>
            <input type="time" id="visit-time" required>
          </div>
        </div>
        
        <div class="form-group" style="margin-top: 1.5rem;">
          <label for="guests">Number of Guests</label>
          <input type="number" id="guests" min="1" max="10" required value="1" style="width: 100%;">
        </div>

        <div class="form-group" style="margin-top: 1.5rem;">
          <label for="special-requests">Special Requests / Message</label>
          <textarea id="special-requests" rows="4" placeholder="Any specific requirements or questions?"></textarea>
        </div>

        <button type="submit" class="btn-primary" style="margin-top: 2rem;">Submit Reservation Request</button>
      </form>
    </div>

    <!-- Summary Section -->
    <div class="booking-summary glass">
      <h2>Amenity Summary</h2>
      <div class="summary-room-img">
        <img src="${amenity.image}" alt="${amenity.name}">
      </div>
      <h3>${amenity.name}</h3>
      <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">${amenity.shortDesc}</p>
      
      <div class="summary-line">
        <span>Operating Hours</span>
        <span>${amenity.hours}</span>
      </div>
      
      <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 2px dashed var(--color-light-gray);">
        <p style="font-size: 0.85rem; color: var(--color-text-muted); line-height: 1.5;">
          <strong>Note:</strong> Submitting this form does not guarantee your reservation. Our concierge team will contact you shortly to confirm availability and any associated fees.
        </p>
      </div>
    </div>
  `;

  // Form Submission
  const form = document.getElementById('inquiry-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Processing...';
    btn.disabled = true;
    
    // Gather data
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const roomNumber = document.getElementById('room-number').value;
    const visitDate = document.getElementById('visit-date').value;
    const visitTime = document.getElementById('visit-time').value;
    const guests = document.getElementById('guests').value;
    const requests = document.getElementById('special-requests').value;

    // Create WhatsApp Message
    const message = `Hello Aura White Resort! ✨
I would like to make a reservation for your facilities. Here are my details:

*Guest Information:*
Name: ${firstName} ${lastName}
Email: ${email}
Room Number: ${roomNumber ? roomNumber : 'Not Checked In / Walk-in'}

*Reservation Details:*
Facility: ${amenity.name}
Date: ${visitDate}
Time: ${visitTime}
Guests: ${guests} Person(s)

*Special Requests / Message:*
${requests ? requests : '- None -'}

Please let me know if this slot is available. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/628990415500?text=${encodedMessage}`;

    setTimeout(() => {
      window.location.href = waUrl;
    }, 1000);
  });
});
