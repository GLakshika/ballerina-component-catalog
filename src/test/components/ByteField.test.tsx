import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

import ByteField from "../../components/ByteField";

describe("ByteField", () => {
  it("renders a number input with the value", () => {
    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText("Protocol Version")).toHaveValue(4);
  });

  it("calls onChange with a value within 0-255", () => {
    let updatedValue = 0;

    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={(value) => {
          updatedValue = value;
        }}
      />
    );

    fireEvent.change(screen.getByLabelText("Protocol Version"), {
      target: { value: "128" },
    });

    expect(updatedValue).toBe(128);
  });

  it("accepts the lower boundary 0", () => {
    const onChange = vi.fn();

    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Protocol Version"), {
      target: { value: "0" },
    });

    expect(onChange).toHaveBeenCalledWith(0);
  });

  it("accepts the upper boundary 255", () => {
    const onChange = vi.fn();

    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Protocol Version"), {
      target: { value: "255" },
    });

    expect(onChange).toHaveBeenCalledWith(255);
  });

  it("does not call onChange for a value above 255", () => {
    const onChange = vi.fn();

    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Protocol Version"), {
      target: { value: "256" },
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not call onChange for a negative value", () => {
    const onChange = vi.fn();

    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Protocol Version"), {
      target: { value: "-1" },
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not call onChange for a non-integer value", () => {
    const onChange = vi.fn();

    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
        }}
        value={4}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Protocol Version"), {
      target: { value: "1.5" },
    });

    expect(onChange).not.toHaveBeenCalled();
  });

  it("shows the required marker when required", () => {
    render(
      <ByteField
        field={{
          name: "protocolVersion",
          label: "Protocol Version",
          type: "byte",
          required: true,
        }}
        value={4}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Protocol Version \*/)).toBeInTheDocument();
  });
});
