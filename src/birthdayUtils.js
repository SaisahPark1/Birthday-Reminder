export function parseDate(dateString) {
    return new Date(dateString + "T00:00:00");
}

export function getBirthdayStatus(birthday, birthtime, now = new Date()) {
  const [h, m] = birthtime.split(':');
  const born = new Date(`${birthday}T${h.padStart(2, '0')}:${m}:00`);

  const isToday =
    born.getMonth() === now.getMonth() &&
    born.getDate() === now.getDate();

  const next = new Date(
    now.getFullYear(), born.getMonth(), born.getDate(),
    born.getHours(), born.getMinutes()
  );
  if (next < now) next.setFullYear(now.getFullYear() + 1);

  return { msLeft: next - now, isToday };
}

export function formatCountdown(ms){
    const days = Math.floor(ms/86400000)
    ms -= 86400000*days
    const hours = Math.floor(ms/3600000)
    ms -= 3600000*hours
    const minutes = Math.floor(ms/60000)
    ms -= 60000*minutes
    const seconds = Math.floor(ms/1000)
    return `${days}d ${hours}h ${minutes}m ${seconds}s`
}

export function toDateString(date) {
    let dateList = date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric'}).split('/')
    return [dateList[2], dateList[0], dateList[1]].join('-')
}