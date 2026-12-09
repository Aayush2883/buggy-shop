// Date helpers used for delivery estimates.

const DAY_MS = 24 * 60 * 60 * 1000;

/** Whole days between two dates (order does not matter). */
function daysBetween(a, b) {
  return Math.floor(Math.abs(new Date(b) - new Date(a)) / DAY_MS);
}

/** Adds n business days (Mon-Fri) to a date and returns a new Date. */
function addBusinessDays(date, n) {
  const d = new Date(date);
  let added = 0;
  while (added < n) {
    d.setUTCDate(d.getUTCDate() + 1);
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) added++;
  }
  return d;
}

module.exports = { daysBetween, addBusinessDays, DAY_MS };
