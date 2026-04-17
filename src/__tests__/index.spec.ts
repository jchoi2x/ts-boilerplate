import { describe, expect, it } from "vitest";

import { greet } from "../index";

describe("greet", () => {
  it("returns a greeting with the provided name", () => {
    expect(greet("Jchoi")).toBe("Hello, Jchoi!");
  });
});
