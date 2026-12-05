import { describe, it, expect } from "vitest";
import { formatCommentTime } from "./formatters.js";

describe("formatCommentTime()", () => {
  // Test 1: Recent comment (< 1 min)
  it('returns "Just now" for comments posted less than 1 minute ago', () => {
    // Arrange: create timestamp for right now
    const now = new Date().toISOString();

    // Act
    const result = formatCommentTime(now);

    // Assert
    expect(result).toBe("Just now");
  });

  // Test 2: Comments posted within the hour
  it('returns "Xm ago" for comments posted within the last hour', () => {
    // Arrange: 15 minutes ago
    const fifteenMinutesAgo = new Date(
      Date.now() - 15 * 60 * 1000,
    ).toISOString();

    // Act
    const result = formatCommentTime(fifteenMinutesAgo);

    // Assert
    expect(result).toBe("15m ago");
  });

  // Test 3: Comments posted hours ago
  it('returns "Xh ago" for comments posted between 1 and 24 hours ago', () => {
    // Arrange: 3 hours ago
    const threeHoursAgo = new Date(
      Date.now() - 3 * 60 * 60 * 1000,
    ).toISOString();

    // Act
    const result = formatCommentTime(threeHoursAgo);

    // Assert
    expect(result).toBe("3h ago");
  });

  // Test 4: Defensive guard clauses (prevents app crashes)
  it("handles edge cases and invalid inputs gracefully", () => {
    // Assert null, undefined, empty string, and malformed strings
    expect(formatCommentTime(null)).toBe("");
    expect(formatCommentTime(undefined)).toBe("");
    expect(formatCommentTime("")).toBe("");
    expect(formatCommentTime("not-a-valid-date")).toBe("");
  });
});
