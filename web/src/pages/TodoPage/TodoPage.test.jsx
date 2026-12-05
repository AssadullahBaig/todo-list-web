/**
 * Integration Test File — TodoPage
 *
 * Unlike the isolated unit tests in src/utils/, this integration test renders
 * the real TodoPage together with MainLayout, Sidebar, TodoHeader, TodoList,
 * TodoCard, DashboardView, and localStorage to test real user flows.
 */
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoPage from "./TodoPage.jsx";

// Clear saved data before every test so each test starts fresh
// with the default initial tasks.
beforeEach(() => {
  localStorage.clear();
});

describe("TodoPage (Main App Page)", () => {
  it("shows the page heading and loads the starter tasks", () => {
    // 1. Arrange & Act: Render the actual TodoPage on a virtual screen
    render(<TodoPage />);

    // 2. Assert: Main heading and starter tasks from initialTodos.js are visible
    expect(
      screen.getByRole("heading", { name: "My Tasks" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Finish React Assignment")).toBeInTheDocument();
    expect(screen.getByText("Study Clean Code")).toBeInTheDocument();
    expect(screen.getByText("Workout")).toBeInTheDocument();
  });

  it("lets a user add a new task using the quick-add input", async () => {
    // Arrange: Start userEvent (simulates real typing and clicking)
    const user = userEvent.setup();
    render(<TodoPage />);

    const quickAddInput = screen.getByPlaceholderText(/Add a new task/i);
    const addButton = screen.getByRole("button", { name: /Add Task/i });

    // Act: Type a task title and click "Add Task"
    await user.type(quickAddInput, "Buy groceries");
    await user.click(addButton);

    // Assert: The new task shows up in the list and input clears
    expect(screen.getByText("Buy groceries")).toBeInTheDocument();
    expect(quickAddInput).toHaveValue("");
  });

  it("filters tasks when the user types in the search box", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoPage />);

    const searchInput = screen.getByPlaceholderText("Filter tasks...");

    // Act: Search for "Workout"
    await user.type(searchInput, "Workout");

    // Assert: "Workout" stays visible, other tasks are hidden
    expect(screen.getByText("Workout")).toBeInTheDocument();
    expect(
      screen.queryByText("Finish React Assignment"),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Study Clean Code")).not.toBeInTheDocument();
  });

  it("switches between Active and Completed task tabs", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoPage />);

    // Act: Click the "Completed" tab
    const completedTab = screen.getByRole("button", { name: /Completed/i });
    await user.click(completedTab);

    // Assert: Only the completed starter task ("Workout") is shown
    expect(screen.getByText("Workout")).toBeInTheDocument();
    expect(
      screen.queryByText("Finish React Assignment"),
    ).not.toBeInTheDocument();

    // Act: Click the "Active" tab
    const activeTab = screen.getByRole("button", { name: /Active/i });
    await user.click(activeTab);

    // Assert: Active tasks appear and "Workout" is hidden
    expect(screen.getByText("Finish React Assignment")).toBeInTheDocument();
    expect(screen.getByText("Study Clean Code")).toBeInTheDocument();
    expect(screen.queryByText("Workout")).not.toBeInTheDocument();
  });

  it("marks an active task as completed when its checkbox is clicked", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoPage />);

    // Initially 1 of 3 starter tasks is completed ("Workout")
    expect(screen.getByText("1 of 3 done")).toBeInTheDocument();

    // Act: Click the first "Mark complete" checkbox button
    const completeButtons = screen.getAllByLabelText("Mark complete");
    await user.click(completeButtons[0]);

    // Assert: Completion count updates to 2 of 3 done
    expect(screen.getByText("2 of 3 done")).toBeInTheDocument();
  });

  it("deletes a task and restores it when the user clicks Undo", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoPage />);

    // Act: Click the delete button on the first task card
    const deleteButtons = screen.getAllByTitle("Delete task");
    await user.click(deleteButtons[0]);

    // Assert: The undo notification appears
    expect(screen.getByText("Task deleted")).toBeInTheDocument();
    const undoButton = screen.getByRole("button", { name: "Undo" });
    expect(undoButton).toBeInTheDocument();

    // Act: Click Undo to restore the deleted task
    await user.click(undoButton);

    // Assert: All 3 starter tasks are back and the toast disappears
    expect(screen.queryByText("Task deleted")).not.toBeInTheDocument();
    expect(screen.getByText("Finish React Assignment")).toBeInTheDocument();
    expect(screen.getByText("Study Clean Code")).toBeInTheDocument();
    expect(screen.getByText("Workout")).toBeInTheDocument();
  });

  it("opens the Analytics Dashboard view when clicking View Analytics", async () => {
    // Arrange
    const user = userEvent.setup();
    render(<TodoPage />);

    // Act: Click the "View Analytics" button in the header
    const analyticsButton = screen.getByRole("button", {
      name: /View Analytics/i,
    });
    await user.click(analyticsButton);

    // Assert: Dashboard view renders with its heading
    expect(
      screen.getByRole("heading", { name: "Workspace Analytics" }),
    ).toBeInTheDocument();
  });
});
