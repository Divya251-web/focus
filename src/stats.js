const KEY = "focus-stats";
const empty = { date: "", sessions: 0, minutes: 0, streak: 0 };

// Local date as text. offset -1 means yesterday.
export function dayKey(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function loadStats() {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return empty;
  }
}

export function saveStats(stats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(stats));
  } catch {
    // Storage is blocked: the app still works, but forgets on refresh.
  }
}

// What to show today. Old totals do not count, and a missed day ends the streak.
export function viewStats(stats) {
  const isToday = stats.date === dayKey();
  const alive = isToday || stats.date === dayKey(-1);
  return {
    sessions: isToday ? stats.sessions : 0,
    minutes: isToday ? stats.minutes : 0,
    streak: alive ? stats.streak : 0,
  };
}

export function addSession(stats, minutes) {
  const today = viewStats(stats);
  return {
    date: dayKey(),
    sessions: today.sessions + 1,
    minutes: today.minutes + minutes,
    streak: stats.date === dayKey() ? stats.streak : today.streak + 1,
  };
}
