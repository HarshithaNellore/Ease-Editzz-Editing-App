export const validateTrimTimes = (start: string, end: string) => {
  const s = parseFloat(start);
  const e = parseFloat(end);

  if (isNaN(s) || isNaN(e)) {
    return { valid: false, message: "Start and End must be numbers" };
  }

  if (s < 0 || e < 0) {
    return { valid: false, message: "Times cannot be negative" };
  }

  if (e <= s) {
    return { valid: false, message: "End must be greater than Start" };
  }

  return { valid: true, message: "" };
};
