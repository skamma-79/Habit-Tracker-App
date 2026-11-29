
export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getPreviousDate(dateKey) {
  const date = new Date(`${dateKey}T12:00:00`);
  date.setDate(date.getDate() - 1);

  return getLocalDateKey(date);
}

export function calculateStreaks(completionDates = []) {
  const dates = [...new Set(completionDates)].sort();

  if (dates.length === 0) {
    return { currentStreak: 0, bestStreak: 0 };
  }

  let bestStreak = 0;
  let streak = 0;
  let previousDate = null;

  dates.forEach((date) => {
    if (previousDate && getPreviousDate(date) === previousDate) {
      streak++;
    } else {
      streak = 1;
    }

    bestStreak = Math.max(bestStreak, streak);
    previousDate = date;
  });

  const today = getLocalDateKey();
  const yesterday = getPreviousDate(today);
  const lastDate = dates[dates.length - 1];

  let currentStreak = 0;

  if (lastDate === today || lastDate === yesterday) {
    currentStreak = 1;
    let checkDate = lastDate;

    for (let i = dates.length - 2; i >= 0; i--) {
      if (getPreviousDate(checkDate) === dates[i]) {
        currentStreak++;
        checkDate = dates[i];
      } else {
        break;
      }
    }
  }

  return { currentStreak, bestStreak };
}
