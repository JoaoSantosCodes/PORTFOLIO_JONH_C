/**
 * Authentication Utilities
 * 
 * Helper functions for authentication and security.
 * In production, these should be handled by a backend.
 */

/**
 * Simple password strength validation
 */
export const validatePasswordStrength = (password: string): {
  valid: boolean;
  score: number;
  feedback: string[];
} => {
  const feedback: string[] = [];
  let score = 0;

  // Length check
  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push('Senha deve ter pelo menos 8 caracteres');
  }

  // Contains uppercase
  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Adicione letras maiúsculas');
  }

  // Contains lowercase
  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Adicione letras minúsculas');
  }

  // Contains numbers
  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push('Adicione números');
  }

  // Contains special characters
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Adicione caracteres especiais');
  }

  return {
    valid: score >= 3, // At least 3 out of 5 criteria
    score,
    feedback: feedback.length > 0 ? feedback : ['Senha forte'],
  };
};

/**
 * Rate limiting helper (client-side, basic)
 * In production, this should be handled by the backend
 */
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>();

export const checkRateLimit = (identifier: string, maxAttempts = 5, windowMs = 15 * 60 * 1000): {
  allowed: boolean;
  remainingAttempts: number;
  resetAt?: number;
} => {
  const now = Date.now();
  const attempts = loginAttempts.get(identifier);

  if (!attempts) {
    loginAttempts.set(identifier, { count: 1, lastAttempt: now });
    return {
      allowed: true,
      remainingAttempts: maxAttempts - 1,
    };
  }

  // Reset if window has passed
  if (now - attempts.lastAttempt > windowMs) {
    loginAttempts.set(identifier, { count: 1, lastAttempt: now });
    return {
      allowed: true,
      remainingAttempts: maxAttempts - 1,
    };
  }

  // Check if exceeded
  if (attempts.count >= maxAttempts) {
    const resetAt = attempts.lastAttempt + windowMs;
    return {
      allowed: false,
      remainingAttempts: 0,
      resetAt,
    };
  }

  // Increment attempts
  attempts.count += 1;
  attempts.lastAttempt = now;
  loginAttempts.set(identifier, attempts);

  return {
    allowed: true,
    remainingAttempts: maxAttempts - attempts.count,
  };
};

/**
 * Clear rate limit for identifier
 */
export const clearRateLimit = (identifier: string): void => {
  loginAttempts.delete(identifier);
};

/**
 * Sanitize username input
 */
export const sanitizeUsername = (username: string): string => {
  return username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
};

/**
 * Validate username format
 */
export const validateUsername = (username: string): { valid: boolean; error?: string } => {
  const sanitized = sanitizeUsername(username);

  if (!sanitized || sanitized.length === 0) {
    return { valid: false, error: 'Usuário é obrigatório' };
  }

  if (sanitized.length < 3) {
    return { valid: false, error: 'Usuário deve ter pelo menos 3 caracteres' };
  }

  if (sanitized.length > 20) {
    return { valid: false, error: 'Usuário deve ter no máximo 20 caracteres' };
  }

  if (!/^[a-z0-9_]+$/.test(sanitized)) {
    return { valid: false, error: 'Usuário deve conter apenas letras, números e underscore' };
  }

  return { valid: true };
};
