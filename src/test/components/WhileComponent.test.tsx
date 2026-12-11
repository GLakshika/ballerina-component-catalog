import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import WhileComponent from "../../components/WhileComponent";
import type { WhileControlDefinition } from "../../types/ControlDefinitions";

const value: WhileControlDefinition = {
  kind: "while",
  condition: "attempts < 3",
  body: "    attempts += 1;",
};

describe("WhileComponent", () => {
  it("renders the loop condition, body, and generated code", () => {
    render(<WhileComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Condition")).toHaveValue("attempts < 3");
    expect(screen.getByLabelText("Loop body")).toHaveValue("    attempts += 1;");
    expect(screen.getByText(/while attempts < 3/)).toBeInTheDocument();
  });

  it("emits an updated loop body", () => {
    const onChange = vi.fn();
    render(<WhileComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Loop body"), { target: { value: "    retry();" } });

    expect(onChange).toHaveBeenCalledWith({ ...value, body: "    retry();" });
  });
});
