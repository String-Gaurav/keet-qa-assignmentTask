export interface UserData {
  username: string;
  email: string;
  password: string;
}

export const validUserData: UserData = {
  username: 'testuser',
  email: 'testuser@example.com',
  password: 'Test@1234',
};

export const usernameValidationData = {
  empty: '',
  whitespace: '   ',
  tooShort: 'ab',
  invalidCharacters: 'username!@#',
  tooLong: 'a'.repeat(40),
};

export const searchableUsernameNegatives = [
  { label: 'only letters', value: 'abc' },
  { label: 'only numbers', value: '123' },
  { label: 'too short', value: 'a1' },
  { label: 'invalid character', value: 'ab$' },
];

export const searchableUsernamePositives = [
  { label: 'letters and numbers min length', value: 'ab1' },
  { label: 'letters numbers underscore', value: 'a_1' },
];

