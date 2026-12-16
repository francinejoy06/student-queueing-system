const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error message, or null when the input is valid.
function validateRegistration({ fullName, email, password, confirmPassword }) {
  if (fullName.length < 2 || fullName.length > 100) {
    return 'Enter your full name (2 to 100 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 100) {
    return 'Enter a valid email address.';
  }
  if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
    return 'Your password must be at least 8 characters and no more than 72 bytes.';
  }
  if (password !== confirmPassword) {
    return 'The passwords do not match.';
  }
  return null;
}

module.exports = { validateRegistration, EMAIL_REGEX };