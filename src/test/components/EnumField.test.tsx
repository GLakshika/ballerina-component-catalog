import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import EnumField from "../../components/EnumField";

describe("EnumField", () => {
  it("renders all available options", () => {
    render(
      <EnumField
        field={{
          name: "httpMethod",
          label: "HTTP Method",
          type: "enum",
          options: ["GET", "POST", "PUT", "DELETE"],
        }}
        value="GET"
        onChange={() => {}}
      />
    );

    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "GET" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "POST" })).toBeInTheDocument();
  });

  it("calls onChange when another option is selected", () => {
    let updatedValue = "GET";

    render(
      <EnumField
        field={{
          name: "httpMethod",
          label: "HTTP Method",
          type: "enum",
          options: ["GET", "POST", "PUT", "DELETE"],
        }}
        value="GET"
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "POST" },
    });

    expect(updatedValue).toBe("POST");
  });
});
