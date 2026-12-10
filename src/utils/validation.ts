import type { FieldDefinition, FieldValue } from "../types/FieldDefinitions";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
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
      // String comparisons for simple limits if needed, or numeric fallback for simple checks
      if (field.min !== undefined && Number(value) < Number(field.min)) {
        return { isValid: false, error: `Must be at least ${field.min}` };
      }
      if (field.max !== undefined && Number(value) > Number(field.max)) {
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
