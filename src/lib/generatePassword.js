export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
export const NUMBERS = "1234567890";
export const SPECIAL_CHARACTERS = "!@#$%^&*()_+-=[{]}|:;?";

/**
 * Build a random password from letters, plus numbers and special characters
 * when they are switched on. `random` defaults to Math.random and can be
 * replaced in tests.
 */
export function generatePassword(
  { length, includeNumbers, includeSpecialCharacters },
  random = Math.random
) {
  let characters = LETTERS;
  if (includeNumbers) characters += NUMBERS;
  if (includeSpecialCharacters) characters += SPECIAL_CHARACTERS;

  let password = "";
  for (let i = 0; i < Number(length); i++) {
    password += characters.charAt(Math.floor(random() * characters.length));
  }
  return password;
}
