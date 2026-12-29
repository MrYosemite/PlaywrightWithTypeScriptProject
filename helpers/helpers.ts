const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

export const dateTimeInDaysFromNow = (days: number): string => {
    return new Date(Date.now() + days * DAY_MS).toISOString()
}

export const dateTimeInHoursFromNow = (hours: number): string => {
    return new Date(Date.now() + hours * HOUR_MS).toISOString()
}
