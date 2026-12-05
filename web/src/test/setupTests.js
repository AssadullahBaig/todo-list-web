import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

// Automatically clear the simulated browser screen after each test
// so one test's elements don't leak into the next test.
afterEach(() => {
  cleanup();
});
