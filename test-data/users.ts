/**
 * SauceDemo application users.
 *
 * These are the public, documented demo accounts published on the
 * SauceDemo login page. They are not real credentials.
 */
export const PASSWORD = 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
  error: 'error_user',
  visual: 'visual_user',
} as const;

/**
 * Login inputs that must never authenticate successfully.
 */
export const invalidCredentials = {
  unknownUsername: 'unknown_user',
  wrongPassword: 'wrong_password',
} as const;
