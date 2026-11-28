import { describe, expect, it } from "vitest";
import { cardTilt } from "@/components/motion/rules";
describe("Voxora card motion", () => {
  it("limits tilt to the requested eight degrees on both axes", () => {
    expect(cardTilt(0, 0)).toEqual({ x: 8, y: -8 });
    expect(cardTilt(1, 1)).toEqual({ x: -8, y: 8 });
    expect(cardTilt(-2, 3)).toEqual({ x: -8, y: -8 });
    expect(cardTilt(0.5, 0.5)).toEqual({ x: 0, y: 0 });
  });
});
