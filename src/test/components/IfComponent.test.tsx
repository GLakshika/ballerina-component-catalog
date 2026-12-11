import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import IfComponent from "../../components/IfComponent";
import type { IfControlDefinition } from "../../types/ControlDefinitions";

const value: IfControlDefinition = {
  kind: "if",
  condition: "isReady",
  thenBody: "    start();",
  elseBody: "    waitForReady();",
};

describe("IfComponent", () => {
  it("renders its configuration and Ballerina branches", () => {
    const { container } = render(<IfComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Condition")).toHaveValue("isReady");
    expect(container.querySelector(".code-example")).toHaveTextContent(/if isReady/);
    expect(container.querySelector(".code-example")).toHaveTextContent(/waitForReady/);
  });

  it("emits updated conditions and omits an empty else branch", () => {
    const onChange = vi.fn();
    const { container } = render(<IfComponent value={{ ...value, elseBody: "" }} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Condition"), { target: { value: "hasAccess" } });

    expect(onChange).toHaveBeenCalledWith({ ...value, elseBody: "", condition: "hasAccess" });
    expect(container.querySelector(".code-example")).not.toHaveTextContent("else");
  });
});
