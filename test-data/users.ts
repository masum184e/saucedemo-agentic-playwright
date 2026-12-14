/**
 * Public SauceDemo accounts documented on the login page.
 * These are shared demo credentials, not real user secrets.
 */
export const PASSWORD = "secret_sauce";

export const USERS = {
  standard: {
    username: "standard_user",
    password: PASSWORD,
  },
  lockedOut: {
    username: "locked_out_user",
    password: PASSWORD,
  },
  problem: {
    username: "problem_user",
    password: PASSWORD,
  },
  error: {
    username: "error_user",
    password: PASSWORD,
  },
} as const;

export const INVALID_CREDENTIALS = {
  unknownUsername: {
    username: "unknown_user",
    password: PASSWORD,
  },
  wrongPassword: {
    username: "standard_user",
    password: "invalid_password",
  },
} as const;

export const LOGIN_ERRORS = {
  usernameRequired: "Epic sadface: Username is required",
  passwordRequired: "Epic sadface: Password is required",
  invalidCredentials:
    "Epic sadface: Username and password do not match any user in this service",
  lockedOut: "Epic sadface: Sorry, this user has been locked out.",
} as const;
