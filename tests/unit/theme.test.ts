import { describe, expect, it } from "vitest";
import { skyForHour } from "@/lib/theme-client";

describe("skyForHour", () => {
  it("maps the local hour to a light-mode sky", () => {
    expect(skyForHour(6)).toBe("dawn");
    expect(skyForHour(12)).toBe("day");
    expect(skyForHour(18)).toBe("dusk");
    expect(skyForHour(23)).toBe("dusk");
    expect(skyForHour(2)).toBe("dusk");
  });
});
