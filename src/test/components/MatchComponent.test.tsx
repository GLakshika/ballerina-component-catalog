import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import MatchComponent from "../../components/MatchComponent";
import type { MatchControlDefinition } from "../../types/ControlDefinitions";

const value: MatchControlDefinition = {
  kind: "match",
  expression: "status",
  cases: '    "READY" => start();\n    _ => wait();',
};

describe("MatchComponent", () => {
  it("renders the expression, cases, and match code", () => {
    const { container } = render(<MatchComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Expression")).toHaveValue("status");
    expect(screen.getByLabelText("Match cases")).toHaveValue(value.cases);
    expect(container.querySelector(".code-example")).toHaveTextContent(/match status/);
    expect(container.querySelector(".code-example")).toHaveTextContent(/READY/);
  });

  it("emits an updated match expression", () => {
    const onChange = vi.fn();
    render(<MatchComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Expression"), { target: { value: "order.state" } });

    expect(onChange).toHaveBeenCalledWith({ ...value, expression: "order.state" });
  });
});
