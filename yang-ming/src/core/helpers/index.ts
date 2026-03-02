import { format } from 'date-fns';

const dateFormat = (date: string | Date) => format(new Date(date), 'yyyy-MM-dd');

const convertObjectToParams = (params) =>
  Object.entries(params)
    .map((value) => value.join('='))
    .join('&');

const sleep = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }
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

const extractStatusCode = (error: any): string => {
  return (
    error?.message
      ?.match(/statusCode=\d+/)
      ?.at(0)
      .split('=')
      .at(-1) ||
    (error?.response?.statusCode && String(error.response.statusCode)) ||
    null
  );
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
  convertObjectToParams,
  sleep,
  dateFormat,
  stripTags,
  textPrettify,
  getRandomNumberByRange,
  isSomeIncludes,
  extractStatusCode,
  isJSONStringAnObject,
};
