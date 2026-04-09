import { describe, it, expect } from "vitest";
import { mapUiRoomToDto } from "./roomService";

describe("roomService", () => {
  describe("mapUiRoomToDto", () => {
    it("should correctly map UI room payload to DTO", () => {
      const uiPayload = {
        hotelId: 1,
        number: "101",
        roomTypeId: 10,
        floor: 1,
        capacity: 2,
        price: 150,
        imageUrl: "http://example.com/room.jpg",
      };

      const result = mapUiRoomToDto(uiPayload);

      expect(result.hotelId).toBe(1);
      expect(result.roomNumber).toBe("101");
      expect(result.roomTypeId).toBe(10);
      expect(result.floor).toBe(1);
      expect(result.capacity).toBe(2);
      expect(result.pricePerNight).toBe(150);
      expect(result.imageUrl).toBe("http://example.com/room.jpg");
    });

    it("should handle partial updates and type conversions", () => {
      const partialPayload = {
        number: "202",
        price: 200, // Fixed type
      };

      const result = mapUiRoomToDto(partialPayload);

      expect(result.roomNumber).toBe("202");
      expect(result.pricePerNight).toBe(200);
    });
  });
});
