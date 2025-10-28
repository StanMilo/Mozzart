export const formatTimeDisplay = (status, matchTime) => {
  if (!matchTime) return "";

  try {
    // Handle ISO 8601 timestamp format
    const date = new Date(matchTime);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return matchTime;
    }

    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");

    return `${hours}:${minutes}`;
  } catch (error) {
    console.error("Error formatting time:", error, matchTime);
    return matchTime;
  }
};

export const formatDateDisplay = (dateString) => {
  if (!dateString) return "";

  try {
    // Handle ISO 8601 timestamp format
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
      console.warn("Invalid date:", dateString);
      return dateString;
    }

    const day = date.getDate().toString().padStart(2, "0");
    const month = date.toLocaleString("en-GB", { month: "short" });

    return `${day} ${month}`;
  } catch (error) {
    console.error("Error formatting date:", error, dateString);
    return dateString;
  }
};
