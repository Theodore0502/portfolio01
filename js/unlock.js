// ===== SECRET CODE VALIDATION & ROUTING =====

// Code mapping: code → destination page
const CODE_ROUTES = {
  '20251230': 'message-20251230.html'
};

// Get form elements
const form = document.getElementById('unlockForm');
const codeInput = document.getElementById('code-input');
const errorMessage = document.getElementById('error-message');

// Handle form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get input value and normalize it
  const code = codeInput.value.trim();

  // Check if input is empty
  if (code === '') {
    showError('Bạn quên nhập code mất rùi... Hãy nhập code vào ô trên nhé!');
    return;
  }

  // Normalize code to uppercase for comparison
  const normalizedCode = code.toUpperCase();

  // Check if code exists in routes
  if (CODE_ROUTES[normalizedCode]) {
    // Valid code - redirect to message page1
    window.location.href = CODE_ROUTES[normalizedCode];
  } else {
    // Invalid code - show error
    showError('Bạn nhập sai code mất rùi... Cố gắng thử nhập lại nhé!');
  }
});

// Show error message with animation
function showError(message) {
  errorMessage.textContent = message; // Set the error message
  errorMessage.classList.add('show');
  codeInput.value = '';
  codeInput.focus();

  // Shake the input
  codeInput.style.animation = 'shake 0.5s ease';

  // Remove error after 3 seconds
  setTimeout(() => {
    errorMessage.classList.remove('show');
    codeInput.style.animation = '';
  }, 3000);
}

// Auto-uppercase as user types (keep numbers and letters)
codeInput.addEventListener('input', (e) => {
  e.target.value = e.target.value.toUpperCase();
});

// Easter egg: Press Enter on empty input for hint
codeInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && codeInput.value.trim() === '') {
    e.preventDefault();
    codeInput.placeholder = '💡 Gợi ý: Hãy hỏi người tạo lập!';
    setTimeout(() => {
      codeInput.placeholder = '';
    }, 3000);
  }
});
