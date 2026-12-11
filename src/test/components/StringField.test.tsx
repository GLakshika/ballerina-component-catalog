import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";

import StringField from "../../components/StringField";

describe("StringField", () => {
  it("renders a text input with the correct label", () => {
    render(
      <StringField
        field={{
          name: "apiName",
          label: "API Name",
          type: "string",
        }}
        value="GitHub"
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText("API Name")).toHaveValue("GitHub");
  });

  it("updates the value when the user enters text", async () => {
    const user = userEvent.setup();

    function TestWrapper() {
      const [value, setValue] = useState("");

      return (
        <StringField
          field={{
            name: "apiName",
            label: "API Name",
            type: "string",
          }}
          value={value}
          onChange={setValue}
        />
      );
    }

    render(<TestWrapper />);

    const input = screen.getByLabelText("API Name");

    await user.type(input, "GitHub");

    expect(input).toHaveValue("GitHub");
  });
});
