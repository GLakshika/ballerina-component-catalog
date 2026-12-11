import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import FloatField from "../../components/FloatField";

describe("FloatField", () => {
  it("renders a number input with the value", () => {
    render(
      <FloatField
        field={{
          name: "timeoutSeconds",
          label: "Timeout",
          type: "float",
        }}
        value={2.5}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText("Timeout")).toHaveValue(2.5);
  });

  it("calls onChange with the entered floating-point number", () => {
    let updatedValue = 0;

    render(
      <FloatField
        field={{
          name: "timeoutSeconds",
          label: "Timeout",
          type: "float",
        }}
        value={2.5}
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByLabelText("Timeout"), {
      target: { value: "3.75" },
    });

    expect(updatedValue).toBe(3.75);
  });

  it("calls onChange with an integer value", () => {
    let updatedValue = 0;

    render(
      <FloatField
        field={{
          name: "timeoutSeconds",
          label: "Timeout",
          type: "float",
        }}
        value={2.5}
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByLabelText("Timeout"), {
      target: { value: "5" },
    });

    expect(updatedValue).toBe(5);
  });

  it("does not call onChange for a non-numeric value", () => {
    const onChange = vi.fn();

    render(
      <FloatField
        field={{
          name: "timeoutSeconds",
          label: "Timeout",
          type: "float",
        }}
        value={2.5}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Timeout"), {
      target: { value: "abc" },
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("shows the required marker when required", () => {
    render(
      <FloatField
        field={{
          name: "timeoutSeconds",
          label: "Timeout",
          type: "float",
          required: true,
        }}
        value={2.5}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Timeout \*/)).toBeInTheDocument();
  });
});
