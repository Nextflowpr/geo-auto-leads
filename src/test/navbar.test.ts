import { describe, expect, it } from "vitest";
import { navigationScrollState } from "@/components/motion/rules";
import { groups } from "@/lib/voxora";
import { navigation } from "@/components/voxora/navigation-data";
describe("Voxora navigation behavior", () => {
  it("intensifies the navbar only after 40 pixels", () => {
    expect(navigationScrollState(40, 0, false).scrolled).toBe(false);
    expect(navigationScrollState(41, 40, false).scrolled).toBe(true);
  });
  it("hides scrolling down and shows scrolling up", () => {
    expect(navigationScrollState(150, 100, false).hidden).toBe(true);
    expect(navigationScrollState(100, 150, false).hidden).toBe(false);
    expect(navigationScrollState(150, 100, true).hidden).toBe(false);
  });
  it("keeps every menu destination in the supporting page registry", () => {
    const destinations = Object.values(groups).flat();
    Object.values(navigation).flat().forEach((item) => expect(destinations).toContain(item.title));
  });
});
