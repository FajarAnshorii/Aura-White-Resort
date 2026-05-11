import { roomsData } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const roomId = params.get('id');
  const container = document.getElementById('booking-container');

  if (!roomId) {
    container.innerHTML = `<h2>No room selected. <a href="/rooms.html">Go back to rooms</a></h2>`;
    return;
  }

  const room = roomsData.find(r => r.id === roomId);

  if (!room) {
    container.innerHTML = `<h2>Room not found. <a href="/rooms.html">Go back to rooms</a></h2>`;
    return;
  }

  document.title = `Checkout - ${room.name}`;

  const formatDate = (date) => date.toISOString().split('T')[0];

  // Calculate default dates
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const urlCheckin = params.get('checkin');
  const urlCheckout = params.get('checkout');
  
  const defaultCheckin = urlCheckin ? urlCheckin : formatDate(today);
  const defaultCheckout = urlCheckout ? urlCheckout : formatDate(tomorrow);

  container.innerHTML = `
    <!-- Form Section -->
    <div class="booking-form-wrapper glass">
      <h2>Guest Details</h2>
      <form id="checkout-form">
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
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" required placeholder="+1 234 567 890">
          </div>
        </div>

        <h2 style="margin-top: 2rem;">Stay Details</h2>
        <div class="form-row">
          <div class="form-group">
            <label for="booking-checkin">Check-in</label>
            <input type="date" id="booking-checkin" required value="${defaultCheckin}" min="${formatDate(today)}">
          </div>
          <div class="form-group">
            <label for="booking-checkout">Check-out</label>
            <input type="date" id="booking-checkout" required value="${defaultCheckout}" min="${formatDate(tomorrow)}">
          </div>
        </div>
        
        <div class="form-group" style="margin-top: 1.5rem;">
          <label for="special-requests">Special Requests</label>
          <textarea id="special-requests" rows="4" placeholder="Any special requests or allergies?"></textarea>
        </div>

        <button type="submit" class="btn-primary" style="margin-top: 2rem;">Confirm Booking</button>
      </form>
    </div>

    <!-- Summary Section -->
    <div class="booking-summary glass">
      <h2>Order Summary</h2>
      <div class="summary-room-img">
        <img src="${room.image}" alt="${room.name}">
      </div>
      <h3>${room.name}</h3>
      <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">${room.shortDesc}</p>
      
      <div class="summary-line">
        <span>Price per night</span>
        <span>Rp ${room.price.toLocaleString('id-ID')}</span>
      </div>
      <div class="summary-line">
        <span>Total Nights</span>
        <span id="total-nights">1</span>
      </div>
      <div class="summary-line">
        <span>Taxes & Fees (10%)</span>
        <span id="taxes">Rp ${(room.price * 0.1).toLocaleString('id-ID')}</span>
      </div>
      
      <div class="summary-total">
        <span>Total Amount</span>
        <span id="total-price">Rp ${(room.price * 1.1).toLocaleString('id-ID')}</span>
      </div>
    </div>
  `;

  // Date Calculation Logic
  const checkinInput = document.getElementById('booking-checkin');
  const checkoutInput = document.getElementById('booking-checkout');
  const totalNightsEl = document.getElementById('total-nights');
  const taxesEl = document.getElementById('taxes');
  const totalPriceEl = document.getElementById('total-price');

  function calculateTotal() {
    const cin = new Date(checkinInput.value);
    const cout = new Date(checkoutInput.value);
    const diffTime = Math.abs(cout - cin);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    
    const nights = diffDays > 0 ? diffDays : 1;
    totalNightsEl.textContent = nights;
    
    const subtotal = nights * room.price;
    const taxes = subtotal * 0.1;
    const total = subtotal + taxes;

    taxesEl.textContent = `Rp ${taxes.toLocaleString('id-ID')}`;
    totalPriceEl.textContent = `Rp ${total.toLocaleString('id-ID')}`;
  }

  checkinInput.addEventListener('change', () => {
    const cin = new Date(checkinInput.value);
    const minCout = new Date(cin);
    minCout.setDate(minCout.getDate() + 1);
    
    if (new Date(checkoutInput.value) <= cin) {
      checkoutInput.value = formatDate(minCout);
    }
    checkoutInput.min = formatDate(minCout);
    calculateTotal();
  });

  checkoutInput.addEventListener('change', calculateTotal);
  
  // Initialize calculation based on pre-filled dates
  calculateTotal();

  // Form Submission
  const form = document.getElementById('checkout-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Processing...';
    btn.disabled = true;
    
    // Gather data
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const checkin = document.getElementById('booking-checkin').value;
    const checkout = document.getElementById('booking-checkout').value;
    const requests = document.getElementById('special-requests').value;
    const totalNights = document.getElementById('total-nights').textContent;
    const totalPrice = document.getElementById('total-price').textContent;

    // Create WhatsApp Message
    const message = `Hello Aura White Resort! 🌿
I would like to confirm my booking. Here are my details:

*Guest Information:*
Name: ${firstName} ${lastName}
Phone: ${phone}
Email: ${email}

*Booking Details:*
Room: ${room.name}
Check-In: ${checkin}
Check-Out: ${checkout}
Total Nights: ${totalNights} night(s)

*Special Requests:*
${requests ? requests : '- None -'}

*Total Amount:* ${totalPrice}

Please let me know the payment instructions. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/628990415500?text=${encodedMessage}`;

    setTimeout(() => {
      // Redirect to WhatsApp
      window.location.href = waUrl;
    }, 1000);
  });
});
