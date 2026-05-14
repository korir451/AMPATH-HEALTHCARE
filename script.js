const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');
const contactForm = document.getElementById('contactForm');
const contactResponse = document.getElementById('contactResponse');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const logoutButton = document.getElementById('logoutButton');
const dashboardName = document.getElementById('dashboardName');
const appointmentCount = document.getElementById('appointmentCount');

navToggle?.addEventListener('click', () => {
  siteNav.classList.toggle('open');
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    siteNav.classList.remove('open');
  }
});

function showMessage(element, text, success = true) {
  if (!element) return;
  element.textContent = text;
  element.style.color = success ? 'var(--primary)' : 'var(--danger)';
}

async function postData(url = '', payload = {}) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.json();
}

function saveAuth(user, token) {
  localStorage.setItem('healthcareToken', token);
  localStorage.setItem('healthcareUser', JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem('healthcareToken');
  localStorage.removeItem('healthcareUser');
}

function getAuthUser() {
  const user = localStorage.getItem('healthcareUser');
  return user ? JSON.parse(user) : null;
}

function requireAuth() {
  const token = localStorage.getItem('healthcareToken');
  if (!token) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

if (bookingForm) {
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = document.getElementById('patientName').value.trim();
    const email = document.getElementById('patientEmail').value.trim();
    const service = document.getElementById('appointmentService').value;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;

    if (!name || !email || !service || !date || !time) {
      showMessage(bookingMessage, 'Please complete all fields before submitting.', false);
      return;
    }

    try {
      const dateTime = new Date(`${date}T${time}`);
      const result = await postData('/api/appointments', { patientName: name, patientEmail: email, service, dateTime });

      if (result.message) {
        showMessage(bookingMessage, result.message, true);
        bookingForm.reset();
      } else {
        showMessage(bookingMessage, 'Unable to submit appointment. Please try again.', false);
      }
    } catch (error) {
      showMessage(bookingMessage, 'Connection error. Please try again later.', false);
    }
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
      showMessage(contactResponse, 'Please complete all fields before sending.', false);
      return;
    }

    try {
      const result = await postData('/api/contact', { name, email, message });
      if (result.message) {
        showMessage(contactResponse, result.message, true);
        contactForm.reset();
      } else {
        showMessage(contactResponse, 'Unable to send message. Please try again.', false);
      }
    } catch (error) {
      showMessage(contactResponse, 'Connection error. Please try again later.', false);
    }
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!email || !password) {
      showMessage(document.getElementById('loginMessage'), 'Please enter your email and password.', false);
      return;
    }

    try {
      const result = await postData('/api/auth/login', { email, password });
      if (result.token) {
        saveAuth(result.user, result.token);
        showMessage(document.getElementById('loginMessage'), 'Login successful. Redirecting...', true);
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1000);
      } else {
        showMessage(document.getElementById('loginMessage'), result.message || 'Login failed.', false);
      }
    } catch (error) {
      showMessage(document.getElementById('loginMessage'), 'Unable to login. Please try again later.', false);
    }
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();

    if (!name || !email || !password) {
      showMessage(document.getElementById('registerMessage'), 'Name, email, and password are required.', false);
      return;
    }

    try {
      const result = await postData('/api/auth/register', { name, email, password, phone });
      if (result.token) {
        saveAuth(result.user, result.token);
        showMessage(document.getElementById('registerMessage'), 'Registration successful. Redirecting to dashboard...', true);
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1200);
      } else {
        showMessage(document.getElementById('registerMessage'), result.message || 'Registration failed.', false);
      }
    } catch (error) {
      showMessage(document.getElementById('registerMessage'), 'Unable to register. Please try again later.', false);
    }
  });
}

if (dashboardName) {
  if (requireAuth()) {
    const user = getAuthUser();
    dashboardName.textContent = user?.name || 'Patient';
    appointmentCount.textContent = '0';
  }
}

if (logoutButton) {
  logoutButton.addEventListener('click', () => {
    clearAuth();
    window.location.href = 'login.html';
  });
}

const anchors = document.querySelectorAll('.site-nav a[href^="#"]');
anchors.forEach((anchor) => {
  anchor.addEventListener('click', () => {
    siteNav.classList.remove('open');
  });
});

