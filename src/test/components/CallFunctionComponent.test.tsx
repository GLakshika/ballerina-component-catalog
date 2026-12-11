import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CallFunctionComponent from "../../components/CallFunctionComponent";
import type { CallFunctionDefinition } from "../../types/StatementDefinitions";

const value: CallFunctionDefinition = {
  kind: "call-function",
  functionName: "processOrder",
  arguments: "order, retryCount",
  resultVariable: "result",
};

describe("CallFunctionComponent", () => {
  it("renders the function configuration and call expression", () => {
    const { container } = render(<CallFunctionComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Function")).toHaveValue("processOrder");
    expect(screen.getByLabelText("Arguments")).toHaveValue("order, retryCount");
    expect(container.querySelector(".code-example")).toHaveTextContent("var result = processOrder(order, retryCount);");
  });

  it("emits function edits and omits a result binding when blank", () => {
    const onChange = vi.fn();
    const { container } = render(<CallFunctionComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Function"), { target: { value: "validateOrder" } });
    expect(onChange).toHaveBeenCalledWith({ ...value, functionName: "validateOrder" });

    const { container: noResultContainer } = render(
      <CallFunctionComponent value={{ ...value, resultVariable: "" }} onChange={() => {}} />
    );
    expect(noResultContainer.querySelector(".code-example")).toHaveTextContent("processOrder(order, retryCount);");
    expect(container.querySelector(".code-example")).toHaveTextContent("var result = processOrder");
  });
});
