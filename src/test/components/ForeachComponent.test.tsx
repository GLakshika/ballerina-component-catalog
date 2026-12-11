import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ForeachComponent from "../../components/ForeachComponent";
import type { ForeachControlDefinition } from "../../types/ControlDefinitions";

const value: ForeachControlDefinition = {
  kind: "foreach",
  bindingPattern: "var item",
  collection: "items",
  body: "    process(item);",
};

describe("ForeachComponent", () => {
  it("renders its binding, collection, body, and generated code", () => {
    render(<ForeachComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Item binding")).toHaveValue("var item");
    expect(screen.getByLabelText("Collection")).toHaveValue("items");
    expect(screen.getByLabelText("Loop body")).toHaveValue("    process(item);");
    expect(screen.getByText(/foreach var item in items/)).toBeInTheDocument();
  });

  it("emits collection changes", () => {
    const onChange = vi.fn();
    render(<ForeachComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Collection"), { target: { value: "orders" } });

    expect(onChange).toHaveBeenCalledWith({ ...value, collection: "orders" });
  });
});
