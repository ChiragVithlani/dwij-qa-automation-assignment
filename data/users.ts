export const users = [
  {
    username: 'standard_user',
    password: 'secret_sauce',
    expected: 'success'
  },
  {
    username: 'locked_out_user',
    password: 'secret_sauce',
    expected: 'locked'
  },
  {
    username: 'standard_user',
    password: 'wrong_password',
    expected: 'invalid'
  }
];
