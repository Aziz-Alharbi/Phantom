import { describe, it, expect } from "vitest";
import { mapUiToDto } from "./bookingService";

describe("bookingService", () => {
  describe("mapUiToDto", () => {
    it("should correctly map UI booking payload to server DTO", () => {
      const uiPayload = {
        hotelId: "123",
        roomId: "456",
        guestId: "789",
        numberOfGuests: 2,
        checkInDate: "2024-04-01",
        checkOutDate: "2024-04-05",
        status: "confirmed" as any,
        source: "website-direct" as any,
        paymentStatus: "paid" as any,
        totalAmount: 400,
        discount: 20,
        notes: "Sea view preferred",
      };

      const result = mapUiToDto(uiPayload);

      expect(result.hotelId).toBe(123);
      expect(result.roomId).toBe(456);
      expect(result.guestId).toBe(789);
      expect(result.numberOfGuests).toBe(2);
      expect(result.checkInDate).toBe("2024-04-01");
      expect(result.checkOutDate).toBe("2024-04-05");
      expect(result.status).toBe("CONFIRMED");
      expect(result.source).toBe("WEBSITE_DIRECT");
      expect(result.paymentStatus).toBe("PAID");
      expect(result.totalAmount).toBe(400);
      expect(result.discount).toBe(20);
      expect(result.notes).toBe("Sea view preferred");
    });

    it("should handle missing optional fields and fallback to defaults", () => {
      const partialPayload = {
        hotelId: "1",
        roomId: "2",
      };

      const result = mapUiToDto(partialPayload);

      expect(result.hotelId).toBe(1);
      expect(result.roomId).toBe(2);
      expect(result.guestId).toBeUndefined();
      expect(result.numberOfGuests).toBe(1);
      expect(result.totalAmount).toBe(0);
    });

    it("should handle snake-case status conversion", () => {
      const payload = {
        status: "in-progress" as any,
      };

      const result = mapUiToDto(payload);
      expect(result.status).toBe("IN_PROGRESS");
    });

    it("should map 'partial' payment status to 'PARTIALLY_PAID'", () => {
      const payload = {
        paymentStatus: "partial" as any,
      };

      const result = mapUiToDto(payload);
      expect(result.paymentStatus).toBe("PARTIALLY_PAID");
    });
  });
});
