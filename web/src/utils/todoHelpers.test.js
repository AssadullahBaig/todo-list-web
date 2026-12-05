import { describe, it, expect } from "vitest";
import {
  calculateCompletionPercentage,
  filterTodosByStatus,
} from "./todoHelpers.js";

// ============================================================================
// Feature 1: Completion Percentage Calculator
// ============================================================================
describe("calculateCompletionPercentage()", () => {
  it("returns 0% when there are no tasks at all", () => {
    // 1. Arrange: No tasks exist
    const completed = 0;
    const total = 0;

    // 2. Act: Run our function
    const result = calculateCompletionPercentage(completed, total);

    // 3. Assert: We expect 0 instead of NaN or an error
    expect(result).toBe(0);
  });

  it("calculates 50% when half the tasks are completed", () => {
    // 1. Arrange: 2 out of 4 tasks done
    const completed = 2;
    const total = 4;

    // 2. Act
    const result = calculateCompletionPercentage(completed, total);

    // 3. Assert
    expect(result).toBe(50);
  });

  it("calculates 100% when all tasks are completed", () => {
    // 1. Arrange: 5 out of 5 tasks done
    const completed = 5;
    const total = 5;

    // 2. Act
    const result = calculateCompletionPercentage(completed, total);

    // 3. Assert
    expect(result).toBe(100);
  });

  it("rounds properly for uneven numbers like 1 out of 3", () => {
    // 1. Arrange: 1 out of 3 tasks done (1 / 3 = 33.333...%)
    const completed = 1;
    const total = 3;

    // 2. Act
    const result = calculateCompletionPercentage(completed, total);

    // 3. Assert: Should round to nearest whole number (33)
    expect(result).toBe(33);
  });
});

// ============================================================================
// Feature 2: Filter Todos by Status ("All", "Active", "Completed")
// ============================================================================
describe("filterTodosByStatus()", () => {
  // A small, simple sample list to use in our tests
  const sampleTodos = [
    { id: 1, title: "Buy milk", completed: false },
    { id: 2, title: "Do laundry", completed: true },
    { id: 3, title: "Write code", completed: false },
  ];

  it('returns only active (uncompleted) tasks when filter is "Active"', () => {
    // Act
    const result = filterTodosByStatus(sampleTodos, "Active");

    // Assert: We should get 2 tasks back ("Buy milk" and "Write code")
    expect(result.length).toBe(2);
    expect(result[0].title).toBe("Buy milk");
    expect(result[1].title).toBe("Write code");
  });

  it('returns only finished tasks when filter is "Completed"', () => {
    // Act
    const result = filterTodosByStatus(sampleTodos, "Completed");

    // Assert: We should get 1 task back ("Do laundry")
    expect(result.length).toBe(1);
    expect(result[0].title).toBe("Do laundry");
  });

  it('returns all tasks when filter is "All"', () => {
    // Act
    const result = filterTodosByStatus(sampleTodos, "All");

    // Assert: All 3 tasks returned
    expect(result.length).toBe(3);
  });
});
