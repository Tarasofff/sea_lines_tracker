import { format } from 'date-fns';
import { DeepOmit } from 'src/libs/types';

const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};

const textPrettify = (message: any) => {
  return JSON.stringify(message, null, '\t');
};

const omit = <T extends Record<string, any>, K extends keyof T>(obj: T, keysToOmit: K[]): DeepOmit<T, K> => {
  const result: any = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (!keysToOmit.includes(key as unknown as K)) {
        if (typeof obj[key as keyof T] === 'object' && obj[key as keyof T] !== null) {
          result[key] = omit(obj[key as keyof T], keysToOmit);
        } else {
          result[key] = obj[key as keyof T];
        }
      }
    }
  }

  return result as DeepOmit<T, K>;
};

const removeObjectKeysByValues = <T extends Record<string, any>>(
  obj: T,
  excludeCriteria: (null | number | string)[],
): Partial<T> => {
  const result: Partial<T> = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];

      if (excludeCriteria.includes(value)) {
        continue;
      }

      if (Array.isArray(value)) {
        const cleanedArray = value.map((item) =>
          typeof item === 'object' && item !== null ? removeObjectKeysByValues(item, excludeCriteria) : item,
        );

        if (cleanedArray.some((item) => !!item)) {
          result[key] = cleanedArray;
        }
      } else if (typeof value === 'object' && value !== null) {
        const cleanedObject = removeObjectKeysByValues(value as Record<string, any>, excludeCriteria);

        if (Object.keys(cleanedObject).length > 0) {
          result[key] = cleanedObject as T[Extract<keyof T, string>];
        }
      } else {
        result[key] = value;
      }
    }
  }

  return result;
};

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

const getRandomNumberByRange = (min: number, max: number) => {
  const rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
};

const removeExtraSpaces = (str: string) => str.replace(/\s+/g, ' ').trim();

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

const toUpperCaseObjectKeys = <T, K>(obj: K): T => {
  if (Array.isArray(obj)) {
    return obj.map(toUpperCaseObjectKeys) as unknown as T;
  }

  if (obj !== null && typeof obj === 'object') {
    const result: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const upperKey = key.toUpperCase();
        result[upperKey] = toUpperCaseObjectKeys(obj[key]);
      }
    }
    return result as T;
  }

  return obj as unknown as T;
};

const addObjectKeySymbolAfterKeyPartName = <T extends Record<string, any>>(
  obj: T,
  char: string,
  fields: string[],
): { [K in keyof T]: T[K] } => {
  const result: any = {};

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      let newKey = key;
      for (const field of fields) {
        if (key.startsWith(field) && key !== field) {
          newKey = key.replace(field, `${field}${char}`) as unknown as Extract<keyof T, string>;
          break;
        }
      }
      result[newKey] = obj[key];
    }
  }

  return result;
};

const dateFormat = (date: string | Date) => format(new Date(date), 'yyyy-MM-dd');

const cookieBuilder = <T>(obj: T) => {
  let result = '';
  Object.keys(obj).forEach((key) => {
    result = `${result}${key}=${obj[key]}; `;
  });
  return result;
};

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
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
  removeExtraSpaces,
  getRandomNumberByRange,
  replaceEmptyString,
  toISOString,
  dateFormat,
  cookieBuilder,
  toUpperCaseObjectKeys,
  delay,
  textPrettify,
  stripTags,
  addObjectKeySymbolAfterKeyPartName,
  omit,
  isSomeIncludes,
  removeObjectKeysByValues,
  isJSONStringAnObject,
};
