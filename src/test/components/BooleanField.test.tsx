import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import BooleanField from "../../components/BooleanField";

describe("BooleanField", () => {
  it("renders a checkbox", () => {
    render(
      <BooleanField
        field={{
          name: "authentication",
          label: "Enable Authentication",
          type: "boolean",
        }}
        value={true}
        onChange={() => {}}
      />
    );

    expect(
      screen.getByRole("checkbox", {
        name: "Enable Authentication",
      })
    ).toBeChecked();
  });

  it("calls onChange with false when unchecked", () => {
    let updatedValue = true;

    render(
      <BooleanField
        field={{
          name: "authentication",
          label: "Enable Authentication",
          type: "boolean",
        }}
        value={true}
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.click(
      screen.getByRole("checkbox", {
        name: "Enable Authentication",
      })
    );

    expect(updatedValue).toBe(false);
  });
});
