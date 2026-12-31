// MYURI HOTELS — beginner-friendly interactions

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Mobile navigation: open and close the menu when the button is clicked.
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

// Close the mobile menu after a navigation link is selected.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  });
});

// Put the current year in the footer automatically.
document.getElementById('year').textContent = new Date().getFullYear();

// Room enquiry buttons preselect the room in the enquiry form.
document.querySelectorAll('[data-room]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('room-type').value = button.dataset.room;
  });
});

// Gallery lightbox: click a photo to enlarge it.
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeLightboxButton = lightbox.querySelector('.lightbox-close');
let lastFocusedElement = null;

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lastFocusedElement = item;
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.hidden = false;
    closeLightboxButton.focus();
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  if (lastFocusedElement) lastFocusedElement.focus();
}

closeLightboxButton.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

// Date inputs: check-out must be later than check-in.
const checkInInput = document.getElementById('checkin');
const checkOutInput = document.getElementById('checkout');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split('T')[0];
checkInInput.min = localToday;
checkOutInput.min = localToday;

checkInInput.addEventListener('change', () => {
  checkOutInput.min = checkInInput.value || localToday;
  if (checkOutInput.value && checkOutInput.value <= checkInInput.value) {
    checkOutInput.value = '';
  }
});

// This is deliberately a demo form. It validates input but does not transmit or save it.
const bookingForm = document.getElementById('booking-form');
const feedback = document.getElementById('form-feedback');

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  feedback.textContent = '';

  const name = document.getElementById('guest-name').value.trim();
  const phone = document.getElementById('guest-phone').value.replace(/\D/g, '');
  const guests = document.getElementById('guests').value;
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;

  if (!name || !phone || !guests || !checkIn || !checkOut) {
    feedback.textContent = 'Please complete all required fields.';
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    feedback.textContent = 'Please enter a valid 10-digit Indian mobile number.';
    return;
  }
  if (checkIn < localToday) {
    feedback.textContent = 'Check-in cannot be in the past.';
    return;
  }
  if (checkOut <= checkIn) {
    feedback.textContent = 'Check-out must be after check-in.';
    return;
  }

  feedback.textContent = 'Your details passed the demo validation. Nothing has been sent or saved, and no booking has been made. Add a verified hotel contact or secure booking service before using this form with guests.';
});
