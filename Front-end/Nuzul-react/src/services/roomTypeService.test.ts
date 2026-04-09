import { describe, it, expect } from "vitest";
import pricingService from "./roomTypeService";

// Note: roomTypeService currently has no mapping function, 
// so we'll test that the service calls are defined.
describe("roomTypeService", () => {
  it("should have CRUD methods defined", () => {
    expect(pricingService.getAll).toBeDefined();
    expect(pricingService.create).toBeDefined();
    expect(pricingService.update).toBeDefined();
    expect(pricingService.remove).toBeDefined();
  });
});
