export const firstNumber = 24;
export const firstCounter = 2;
/** Numbers run from 001 to 099, then start again, so the display never grows. */
export const nextNumber = (value: number) => (value >= 99 ? 1 : value + 1);
export const nextCounter = (value: number) => (value >= 4 ? 1 : value + 1);
export const formatNumber = (value: number) => String(value).padStart(3, "0");
export const formatCounter = (value: number) => String(value).padStart(2, "0");
