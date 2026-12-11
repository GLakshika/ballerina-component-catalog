import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import UpdateVariableComponent from "../../components/UpdateVariableComponent";
import type { UpdateVariableDefinition } from "../../types/StatementDefinitions";

const value: UpdateVariableDefinition = {
  kind: "update-variable",
  variable: "retryCount",
  expression: "retryCount + 1",
};

describe("UpdateVariableComponent", () => {
  it("renders the variable, new value, and assignment code", () => {
    const { container } = render(<UpdateVariableComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Variable")).toHaveValue("retryCount");
    expect(screen.getByLabelText("New value")).toHaveValue("retryCount + 1");
    expect(container.querySelector(".code-example")).toHaveTextContent("retryCount = retryCount + 1;");
  });

  it("emits changes to the target variable and expression", () => {
    const onChange = vi.fn();
    render(<UpdateVariableComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("New value"), { target: { value: "retryCount + 2" } });

    expect(onChange).toHaveBeenCalledWith({ ...value, expression: "retryCount + 2" });
  });
});
