/**
 * Formats an ISO 8601 date string into a relative human-readable timestamp.
 * Examples: "Just now", "5m ago", "3h ago", "Nov 21, 10:30 AM"
 *
 * @param {string} isoString - Date string to format
 * @returns {string} Relative formatted time string or empty string if invalid
 */
export function formatCommentTime(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "";

  const now = new Date();
  const diffMinutes = Math.floor((now - date) / (1000 * 60));

  if (diffMinutes < 1) return "Just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

