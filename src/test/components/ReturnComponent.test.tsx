import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ReturnComponent from "../../components/ReturnComponent";
import type { ReturnControlDefinition } from "../../types/ControlDefinitions";

describe("ReturnComponent", () => {
  it("renders a return statement with a value", () => {
    const value: ReturnControlDefinition = { kind: "return", expression: "result" };
    render(<ReturnComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Return value (optional)")).toHaveValue("result");
    expect(screen.getByText("return result;")).toBeInTheDocument();
  });

  it("supports a valueless return and emits edited expressions", () => {
    const value: ReturnControlDefinition = { kind: "return", expression: "" };
    const onChange = vi.fn();
    render(<ReturnComponent value={value} onChange={onChange} />);

    expect(screen.getByText("return;")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Return value (optional)"), { target: { value: "order" } });

    expect(onChange).toHaveBeenCalledWith({ kind: "return", expression: "order" });
  });
});
