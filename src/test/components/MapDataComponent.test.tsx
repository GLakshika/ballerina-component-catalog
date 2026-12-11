import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import MapDataComponent from "../../components/MapDataComponent";
import type { MapDataDefinition } from "../../types/StatementDefinitions";

const value: MapDataDefinition = {
  kind: "map-data",
  mapper: "mapOrder",
  source: "order",
  resultVariable: "mappedOrder",
};

describe("MapDataComponent", () => {
  it("renders the mapper configuration and transformation call", () => {
    const { container } = render(<MapDataComponent value={value} onChange={() => {}} />);

    expect(screen.getByLabelText("Data mapper")).toHaveValue("mapOrder");
    expect(screen.getByLabelText("Input expression")).toHaveValue("order");
    expect(container.querySelector(".code-example")).toHaveTextContent("var mappedOrder = mapOrder(order);");
  });

  it("emits mapper updates and supports an unbound result", () => {
    const onChange = vi.fn();
    render(<MapDataComponent value={value} onChange={onChange} />);

    fireEvent.change(screen.getByLabelText("Input expression"), { target: { value: "sourceOrder" } });
    expect(onChange).toHaveBeenCalledWith({ ...value, source: "sourceOrder" });

    const { container } = render(
      <MapDataComponent value={{ ...value, resultVariable: "" }} onChange={() => {}} />
    );
    expect(container.querySelector(".code-example")).toHaveTextContent("mapOrder(order);");
  });
});
