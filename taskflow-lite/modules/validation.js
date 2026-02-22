const errorMsg = document.getElementById('error-msg');

export function validateTaskInput(text) {
  if (!text.trim()) {
    errorMsg.textContent = 'Task cannot be empty.';
    return false;
  }

  if (text.length > 100) {
    errorMsg.textContent = 'Task is too long.';
    return false;
  }

  errorMsg.textContent = '';
  return true;
}

/* XSS Protection */
export function escapeHTML(str) {
  return str.replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}