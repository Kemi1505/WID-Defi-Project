type StrengthLevel = "low" | "medium" | "high";

export function PasswordGen(length: number, strengthLevel: StrengthLevel): string {
  if (length < 8) {
    throw new Error("Password must have at least 6 characters");
  }

  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";

  let characters = lowercase;

  if (strengthLevel === "medium") {
    characters = characters+ uppercase + numbers;
  } else if (strengthLevel === "high") {
    characters = characters + uppercase + numbers + symbols;
  }

  let generatedPassword = "";
  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length);
    generatedPassword += characters[randomNum];
  }

  return generatedPassword;
}
