/**
 * Calculates what percentage of tasks are completed.
 *
 * For example:
 * - 0 tasks total -> 0% (prevents dividing by zero)
 * - 2 out of 4 tasks done -> 50%
 * - 1 out of 3 tasks done -> 33% (rounds nicely)
 *
 * @param {number} completedCount - Number of completed tasks
 * @param {number} totalCount - Total number of tasks
 * @returns {number} Completion percentage (0 to 100)
 */
export function calculateCompletionPercentage(completedCount, totalCount) {
  // If there are no tasks, return 0 to prevent 0 / 0 = NaN
  if (!totalCount || totalCount <= 0) {
    return 0;
  }

  const fraction = completedCount / totalCount;
  return Math.round(fraction * 100);
}

/**
 * Filters a list of todos by their status:
 * - "Active": only uncompleted tasks
 * - "Completed": only finished tasks
 * - "All": everything
 *
 * @param {Array} todos - List of todo objects
 * @param {string} status - "All" | "Active" | "Completed"
 * @returns {Array} Filtered list of todos
 */
export function filterTodosByStatus(todos, status = "All") {
  if (!Array.isArray(todos)) {
    return [];
  }

  if (status === "Active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (status === "Completed") {
    return todos.filter((todo) => todo.completed);
  }

  // If status is "All" or anything else, return all todos
  return todos;
}
