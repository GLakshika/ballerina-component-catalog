import type { FieldDefinition, FieldValue } from "../types/FieldDefinitions";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

function compareDecimals(left: string, right: string): number {
  const parse = (value: string) => {
    const negative = value.startsWith("-");
    const unsigned = negative ? value.slice(1) : value;
    const [whole = "0", fraction = ""] = unsigned.split(".");
    const normalizedWhole = whole.replace(/^0+/, "") || "0";
    const normalizedFraction = fraction.replace(/0+$/, "");
    return { negative, whole: normalizedWhole, fraction: normalizedFraction };
  };

  const a = parse(left);
  const b = parse(right);
  if (a.negative !== b.negative) return a.negative ? -1 : 1;

  let magnitude = a.whole.length - b.whole.length;
  if (magnitude === 0) {
    magnitude = a.whole < b.whole ? -1 : a.whole > b.whole ? 1 : 0;
  }
  if (magnitude === 0) {
    const width = Math.max(a.fraction.length, b.fraction.length);
    const aFraction = a.fraction.padEnd(width, "0");
    const bFraction = b.fraction.padEnd(width, "0");
    magnitude = aFraction < bFraction ? -1 : aFraction > bFraction ? 1 : 0;
  }
  return a.negative ? -magnitude : magnitude;
}

export function validateField(
  field: FieldDefinition,
  value: FieldValue
): ValidationResult {
  // 1. Required check
  if (field.required) {
    if (value === undefined || value === null || value === "") {
      return { isValid: false, error: `${field.label} is required` };
    }
  }

  // If value is empty and not required, it's valid
  if (value === undefined || value === null || value === "") {
    return { isValid: true };
  }

  // 2. Type specific validation
  switch (field.type) {
    case "string": {
      if (typeof value !== "string") {
        return { isValid: false, error: "Value must be a string" };
      }
      if (field.minLength !== undefined && value.length < field.minLength) {
        return {
          isValid: false,
          error: `Must be at least ${field.minLength} characters`,
        };
      }
      if (field.maxLength !== undefined && value.length > field.maxLength) {
        return {
          isValid: false,
          error: `Must be at most ${field.maxLength} characters`,
        };
      }
      if (field.pattern) {
        const regex = new RegExp(field.pattern);
        if (!regex.test(value)) {
          return { isValid: false, error: "Invalid format" };
        }
      }
      break;
    }

    case "int": {
      if (typeof value !== "number" || !Number.isInteger(value)) {
        return { isValid: false, error: "Value must be an integer" };
      }
      if (field.min !== undefined && value < field.min) {
        return { isValid: false, error: `Must be at least ${field.min}` };
      }
      if (field.max !== undefined && value > field.max) {
        return { isValid: false, error: `Must be at most ${field.max}` };
      }
      break;
    }

    case "float": {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        return { isValid: false, error: "Value must be a valid float" };
      }
      if (field.min !== undefined && value < field.min) {
        return { isValid: false, error: `Must be at least ${field.min}` };
      }
      if (field.max !== undefined && value > field.max) {
        return { isValid: false, error: `Must be at most ${field.max}` };
      }
      break;
    }

    case "decimal": {
      if (typeof value !== "string" || !/^-?\d*\.?\d+$/.test(value)) {
        return { isValid: false, error: "Value must be a valid decimal" };
      }
      if (field.min !== undefined && compareDecimals(value, field.min) < 0) {
        return { isValid: false, error: `Must be at least ${field.min}` };
      }
      if (field.max !== undefined && compareDecimals(value, field.max) > 0) {
        return { isValid: false, error: `Must be at most ${field.max}` };
      }
      break;
    }

    case "byte": {
      if (
        typeof value !== "number" ||
        !Number.isInteger(value) ||
        value < 0 ||
        value > 255
      ) {
        return { isValid: false, error: "Value must be a byte (0-255)" };
      }
      break;
    }

    case "enum": {
      if (typeof value !== "string" || !field.options.includes(value)) {
        return { isValid: false, error: "Invalid option selected" };
      }
      break;
    }

    case "boolean": {
      if (typeof value !== "boolean") {
        return { isValid: false, error: "Value must be a boolean" };
      }
      break;
    }
  }

  return { isValid: true };
}
