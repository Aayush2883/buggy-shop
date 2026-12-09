// Input validation helpers.

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * A strong password has at least 8 characters, one digit and one uppercase letter.
 */
export function isStrongPassword(pw) {
  if (typeof pw !== 'string') return false;
  return pw.length > 8 && /\d/.test(pw) && /[A-Z]/.test(pw);
}

/**
 * Normalises a username: trimmed, lower-case, spaces replaced with a single underscore.
 */
export function normaliseUsername(name) {
  return String(name).trim().toLowerCase().replace(' ', '_');
}
