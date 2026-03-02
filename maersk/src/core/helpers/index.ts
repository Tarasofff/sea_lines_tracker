import { add, format } from 'date-fns';

const generateTokenExpiresDate = (hours: number): Date =>
  add(new Date(), {
    hours,
  });

const dateFormat = (date: string | Date) => format(new Date(date), 'yyyy-MM-dd');

const convertObjectToParams = (params) =>
  Object.entries(params)
    .map((value) => value.join('='))
    .join('&');

const toISOString = (date: Date) => {
  const tzOffset = -date.getTimezoneOffset();
  const diff = tzOffset >= 0 ? '+' : '-';

  const pad = (n: any) => `${Math.floor(Math.abs(n))}`.padStart(2, '0');

  return (
    date.getFullYear() +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes()) +
    ':' +
    pad(date.getSeconds()) +
    diff +
    pad(tzOffset / 60) +
    ':' +
    pad(tzOffset % 60)
  );
};

const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
};

const getRandomNumberByRange = (min: number, max: number) => {
  const rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
};

export default {
  generateTokenExpiresDate,
  convertObjectToParams,
  delay,
  dateFormat,
  toISOString,
  stripTags,
  isSomeIncludes,
  getRandomNumberByRange,
};
