import { describe, expect, it } from "vitest";
import { imageUploadError } from "@/lib/voxora";
describe("Voxora image upload rules", () => {
  it("accepts PNG, JPEG and WebP and rejects unsupported files", () => {
    expect(imageUploadError("image/png", 100)).toBeNull();
    expect(imageUploadError("image/jpeg", 100)).toBeNull();
    expect(imageUploadError("image/webp", 100)).toBeNull();
    expect(imageUploadError("image/gif", 100)).toBe("Please choose a PNG, JPG or WebP image.");
  });
  it("allows 20 MB and rejects a larger image", () => {
    expect(imageUploadError("image/png", 20 * 1024 * 1024)).toBeNull();
    expect(imageUploadError("image/png", 20 * 1024 * 1024 + 1)).toBe(
      "Please choose an image smaller than 20 MB.",
    );
  });
});
