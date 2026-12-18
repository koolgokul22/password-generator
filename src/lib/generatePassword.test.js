import { describe, expect, it } from "vitest";
import {
  LETTERS,
  NUMBERS,
  SPECIAL_CHARACTERS,
  generatePassword,
} from "./generatePassword";

const only = (password, allowed) =>
  [...password].every((ch) => allowed.includes(ch));

describe("generatePassword", () => {
  it("returns exactly the requested length, for every slider value", () => {
    for (let length = 5; length <= 15; length++) {
      const pw = generatePassword({
        length,
        includeNumbers: true,
        includeSpecialCharacters: true,
      });
      expect(pw).toHaveLength(length);
    }
  });

  it("accepts the slider's string value", () => {
    const pw = generatePassword({
      length: "12",
      includeNumbers: false,
      includeSpecialCharacters: false,
    });
    expect(pw).toHaveLength(12);
  });

  it("uses only letters when numbers and special characters are off", () => {
    for (let i = 0; i < 200; i++) {
      const pw = generatePassword({
        length: 15,
        includeNumbers: false,
        includeSpecialCharacters: false,
      });
      expect(only(pw, LETTERS)).toBe(true);
    }
  });

  it("leaves out special characters when only numbers are on", () => {
    for (let i = 0; i < 200; i++) {
      const pw = generatePassword({
        length: 15,
        includeNumbers: true,
        includeSpecialCharacters: false,
      });
      expect(only(pw, LETTERS + NUMBERS)).toBe(true);
    }
  });

  it("can pick every allowed character, numbers and specials included", () => {
    const pool = LETTERS + NUMBERS + SPECIAL_CHARACTERS;
    // Step the random source through each slot of the pool in turn.
    let call = 0;
    const stepper = () => (call++ + 0.5) / pool.length;

    const pw = generatePassword(
      { length: pool.length, includeNumbers: true, includeSpecialCharacters: true },
      stepper
    );

    expect(pw).toBe(pool);
  });
});
