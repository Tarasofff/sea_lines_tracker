import { add, format } from 'date-fns';

const generateTokenExpiresDate = (hours: number): Date =>
  add(new Date(), {
    hours,
  });

const dateFormat = (date: string | Date) => format(new Date(date), 'yyyy-MM-dd');

const convertObjectToArray = <T>(value: any): T[] => (!Array.isArray(value) ? (value = [value]) : value);

const trimString = (str: string): string => str.replace(/\s/g, '');

const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};

const getRandomNumberByRange = (min: number, max: number) => {
  const rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
};

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
};

const textPrettify = (data: any) => JSON.stringify(data, null, '\t');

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
  convertObjectToArray,
  trimString,
  isSomeIncludes,
  dateFormat,
  delay,
  getRandomNumberByRange,
  stripTags,
  textPrettify,
  isJSONStringAnObject,
};
