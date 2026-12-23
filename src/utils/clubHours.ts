export interface ClubStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentTimeLabel: string;
  dayName: string;
}

export interface TimeSlot {
  id: string;
  label: string;
  period: 'Morning' | 'Midday' | 'Evening';
}

export interface DayOption {
  isoDate: string;
  shortDay: string;
  dateLabel: string;
  isSunday: boolean;
  hoursLabel: string;
}

const IST_TIMEZONE = 'Asia/Kolkata';

const WEEKDAY_SLOTS: TimeSlot[] = [
  { id: '0600', label: '6:00 AM', period: 'Morning' },
  { id: '0730', label: '7:30 AM', period: 'Morning' },
  { id: '0930', label: '9:30 AM', period: 'Morning' },
  { id: '1130', label: '11:30 AM', period: 'Midday' },
  { id: '1630', label: '4:30 PM', period: 'Evening' },
  { id: '1800', label: '6:00 PM', period: 'Evening' },
  { id: '1930', label: '7:30 PM', period: 'Evening' },
];

const SUNDAY_SLOTS: TimeSlot[] = [
  { id: '0715', label: '7:15 AM', period: 'Morning' },
  { id: '0830', label: '8:30 AM', period: 'Morning' },
  { id: '0945', label: '9:45 AM', period: 'Morning' },
];

/**
 * Computes real-time open/closed state in Asia/Kolkata (IST) using verified club hours:
 * Monday – Saturday: 5:30 AM – 9:00 PM
 * Sunday: 7:00 AM – 11:00 AM
 */
export function getClubStatus(now: Date = new Date()): ClubStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: IST_TIMEZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const currentMinutes = hour * 60 + minute;

  const isSunday = weekday === 'Sun';
  const openMinutes = isSunday ? 7 * 60 : 5 * 60 + 30;
  const closeMinutes = isSunday ? 11 * 60 : 21 * 60;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  const currentTimeLabel = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  let detail = '';
  if (isOpen) {
    detail = isSunday ? 'Closes 11:00 AM IST' : 'Closes 9:00 PM IST';
  } else if (currentMinutes < openMinutes) {
    detail = isSunday ? 'Opens today 7:00 AM IST' : 'Opens today 5:30 AM IST';
  } else {
    // After closing: tomorrow's opening
    const nextIsSunday = weekday === 'Sat';
    detail = nextIsSunday ? 'Opens Sun 7:00 AM IST' : 'Opens tomorrow 5:30 AM IST';
  }

  return {
    isOpen,
    label: isOpen ? 'Open Now' : 'Closed',
    detail,
    currentTimeLabel,
    dayName: weekday,
  };
}

export function getUpcomingDays(count: number = 7): DayOption[] {
  const days: DayOption[] = [];
  const base = new Date();

  for (let i = 0; i < count; i += 1) {
    const date = new Date(base.getTime() + i * 24 * 60 * 60 * 1000);
    const weekday = new Intl.DateTimeFormat('en-US', {
      timeZone: IST_TIMEZONE,
      weekday: 'short',
    }).format(date);
    const dateLabel = new Intl.DateTimeFormat('en-IN', {
      timeZone: IST_TIMEZONE,
      day: 'numeric',
      month: 'short',
    }).format(date);
    const isoDate = new Intl.DateTimeFormat('en-CA', {
      timeZone: IST_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);

    const isSunday = weekday === 'Sun';
    days.push({
      isoDate,
      shortDay: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekday,
      dateLabel,
      isSunday,
      hoursLabel: isSunday ? '7:00 AM – 11:00 AM' : '5:30 AM – 9:00 PM',
    });
  }

  return days;
}

export function getSlotsForDay(isSunday: boolean): TimeSlot[] {
  return isSunday ? SUNDAY_SLOTS : WEEKDAY_SLOTS;
}
