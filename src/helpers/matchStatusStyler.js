import { STATUS_STYLES } from "./matchConstants";

export const getStatusStyle = (status) => {
  const statusLower = status.toLowerCase();

  if (statusLower.includes("live")) {
    return STATUS_STYLES.live;
  }

  if (statusLower.includes("finished")) {
    return STATUS_STYLES.finished;
  }

  if (statusLower.includes("upcoming")) {
    return STATUS_STYLES.upcoming;
  }

  return STATUS_STYLES.default;
};
