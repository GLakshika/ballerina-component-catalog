import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import IntegerField from "../../components/IntegerField";

describe("IntegerField", () => {
  it("renders a number input", () => {
    render(
      <IntegerField
        field={{
          name: "retryCount",
          label: "Retry Count",
          type: "int",
        }}
        value={3}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText("Retry Count")).toHaveValue(3);
  });

  it("calls onChange with the entered number", () => {
    let updatedValue = 0;

    render(
      <IntegerField
        field={{
          name: "retryCount",
          label: "Retry Count",
          type: "int",
        }}
        value={3}
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByLabelText("Retry Count"), {
      target: { value: "5" },
    });

    expect(updatedValue).toBe(5);
  });
});
