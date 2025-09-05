import { PasswordGen } from "./index";

describe("PasswordGen()", () => {
  test("should generate password with appropriate Password length", () => {
    const password = PasswordGen(10, "low");
    expect(password).toHaveLength(10);
  });

  test("should throw error if Password length is less than 6", () => {
    expect(() => PasswordGen(5, "low")).toThrow("Password must have at least 6 characters");
  });

  test("Strength level- Low should only contain lowercase letters", () => {
    const password = PasswordGen(20, "low");
    expect(/^[a-z]+$/.test(password)).toBe(true);
  });

  test("Strength level- Medium should contain lowercase, uppercase or numbers", () => {
    const password = PasswordGen(20, "medium");
    expect(/[A-Z0-9a-z]/.test(password)).toBe(true);
  });

  test("Strength level- High should contain lowercase, uppercase, numbers, or symbols", () => {
    const password = PasswordGen(20, "high");
    expect(/[!@#$%^&*()_+\[\]{}|;:,.<>?A-Za-z0-9]/.test(password)).toBe(true);
  });
});
