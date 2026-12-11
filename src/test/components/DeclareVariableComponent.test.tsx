import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import DeclareVariableComponent from "../../components/DeclareVariableComponent";
import type { DeclareVariableDefinition } from "../../types/StatementDefinitions";

const value: DeclareVariableDefinition = {
  kind: "declare-variable",
  name: "retryCount",
  type: "int",
  expression: "0",
};

describe("DeclareVariableComponent", () => {
  it("renders its configuration and declaration code", () => {
    const { container } = render(<DeclareVariableComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Variable name")).toHaveValue("retryCount");
    expect(screen.getByLabelText("Type")).toHaveValue("int");
    expect(container.querySelector(".code-example")).toHaveTextContent("int retryCount = 0;");
  });

  it("emits updates to the variable configuration", () => {
    const onChange = vi.fn();
    render(<DeclareVariableComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Variable name"), { target: { value: "attempts" } });

    expect(onChange).toHaveBeenCalledWith({ ...value, name: "attempts" });
  });

  it("omits the initializer when no initial expression is provided", () => {
    const { container } = render(<DeclareVariableComponent value={{ ...value, expression: "" }} onChange={() => {}} />);

    expect(container.querySelector(".code-example")).toHaveTextContent("int retryCount;");
  });
});
