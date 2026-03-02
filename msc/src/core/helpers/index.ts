import { add } from 'date-fns';

const generateTokenExpiresDate = (hours: number): Date =>
  add(new Date(), {
    hours,
  });

const sleep = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const replaceEmptyString = <T>(object: any): T => {
  for (const key in object) {
    if (typeof object[key] === 'string' && !object[key].trim().length) {
      object[key] = null;
    }
    if (typeof object[key] === 'object') {
      replaceEmptyString(object[key]);
    }
  }
  return object;
};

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

const dateFormat = (str: string) => {
  const splitDate = str.split('/'); // dd/mm/yyyy

  const year = splitDate.at(-1);
  const month = splitDate.at(1);
  const day = splitDate.at(0);

  return `${year}-${month}-${day}`;
};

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

const textPrettify = (message: any) => {
  return JSON.stringify(message, null, '\t');
};

const isJSONStringAnObject = (str: string) => {
  try {
    const parsed = JSON.parse(str);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed);
  } catch (e) {
    return false;
  }
};

export default {
  generateTokenExpiresDate,
  replaceEmptyString,
  toISOString,
  dateFormat,
  isSomeIncludes,
  sleep,
  stripTags,
  textPrettify,
  getRandomNumberByRange,
  isJSONStringAnObject,
};
