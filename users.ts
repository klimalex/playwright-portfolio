// Public demo credentials published on https://www.saucedemo.com and https://dummyjson.com/docs/auth
export const PASSWORD = 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
} as const;

export const apiUser = { username: 'emilys', password: 'emilyspass' } as const;

export const customer = { firstName: 'Anna', lastName: 'Schmidt', postalCode: '50667' } as const;
