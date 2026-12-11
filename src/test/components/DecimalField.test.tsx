import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import DecimalField from "../../components/DecimalField";

describe("DecimalField", () => {
  it("renders the decimal value as text", () => {
    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
        }}
        value="19.99"
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText("Price")).toHaveValue("19.99");
  });

  it("preserves full precision beyond JavaScript number limits", () => {
    const precise = "0.123456789012345678901234567890";

    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
        }}
        value={precise}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText("Price")).toHaveValue(precise);
  });

  it("calls onChange with the entered string unchanged", () => {
    let updatedValue = "";

    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
        }}
        value="19.99"
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByLabelText("Price"), {
      target: { value: "0.12345678901234567890" },
    });

    expect(updatedValue).toBe("0.12345678901234567890");
  });

  it("calls onChange with a negative decimal", () => {
    let updatedValue = "";

    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
        }}
        value="19.99"
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByLabelText("Price"), {
      target: { value: "-42.5" },
    });

    expect(updatedValue).toBe("-42.5");
  });

  it("does not call onChange for a non-numeric value", () => {
    const onChange = vi.fn();

    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
        }}
        value="19.99"
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Price"), {
      target: { value: "abc" },
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not call onChange for a value with two decimal points", () => {
    const onChange = vi.fn();

    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
        }}
        value="19.99"
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Price"), {
      target: { value: "1.2.3" },
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("shows the required marker when required", () => {
    render(
      <DecimalField
        field={{
          name: "price",
          label: "Price",
          type: "decimal",
          required: true,
        }}
        value="19.99"
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Price \*/)).toBeInTheDocument();
  });
});
