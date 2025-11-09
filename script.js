// ===== LOGIN MODAL LOGIC =====

// Get elements (some may not exist on all pages)
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');
const submitLogin = document.getElementById('submitLogin');
const applyButtons = document.querySelectorAll('.gig-card button');

// Open modal when clicking the Login button
if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'flex';
  });
}

// Open modal when clicking any "Apply Now" button
if (applyButtons.length > 0) {
  applyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      loginModal.style.display = 'flex';
    });
  });
}

// Close modal when clicking Close button
if (closeModal) {
  closeModal.addEventListener('click', () => {
    loginModal.style.display = 'none';
  });
}

// Close modal when clicking outside modal content
window.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = 'none';
  }
});

// Handle login form submission
if (submitLogin) {
  submitLogin.addEventListener('click', () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === '' || password === '') {
      alert('Please enter both username and password!');
    } else {
      alert(`Welcome, ${username}! You are now logged in.`);
      loginModal.style.display = 'none';
    }
  });
}
