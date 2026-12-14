/**
 * SauceDemo test accounts.
 *
 * The usernames are the public demo accounts documented in AGENTS.md.
 * The shared password is read from the APP_PASSWORD env variable so the
 * accounts are not duplicated across test files.
 */
const sharedPassword = process.env.APP_PASSWORD ?? 'secret_sauce';

export type SauceDemoUser = {
  username: string;
  password: string;
};

export const users: Record<'standard' | 'lockedOut', SauceDemoUser> = {
  standard: {
    username: 'standard_user',
    password: sharedPassword,
  },
  lockedOut: {
    username: 'locked_out_user',
    password: sharedPassword,
  },
};

export const invalidCredentials: SauceDemoUser = {
  username: 'invalid_user',
  password: 'invalid_password',
};
