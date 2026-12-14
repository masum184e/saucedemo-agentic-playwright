/**
 * User-facing feedback rendered by the SauceDemo login form.
 *
 * Values must match the application exactly; they are asserted with
 * `toHaveText`, so any change here should be verified against the live app.
 */
export const AuthMessages = {
  USERNAME_REQUIRED: 'Epic sadface: Username is required',
  PASSWORD_REQUIRED: 'Epic sadface: Password is required',
  INVALID_CREDENTIALS:
    'Epic sadface: Username and password do not match any user in this service',
  LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
} as const;
