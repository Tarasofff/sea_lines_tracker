const charCounter = (str: string, type: 'string' | 'number') => {
  const counterType = {
    string: /[a-z|A-Z]/,
    number: /[0-9]/,
  };

  let count = 0;
  str.split('').forEach((el) => {
    if (counterType[type].test(el)) {
      count++;
    }
  });
  return count;
};

const stripTags = (text: string) => {
  if (typeof text === 'string') {
    return text.replace(/(<([^>]+)>)/gi, '');
  }

  return text;
};

const extractDomain = (url: string) => url?.replace(/(^\w+:|^)\/\//, '').replace(/\/.*$/, '');

const splitArrayByIndex = (arr: any, index: number) => {
  if (index > 0 && index < arr.length) {
    return [arr.slice(0, index), arr.slice(-1 * (arr.length - index))];
  }
};

const formBuilder = (data: any) => {
  const formData = new FormData();
  const keys = Object.keys(data);
  const values = Object.values(data);
  keys.forEach((key, index) => {
    formData.append(key, values[index] as string);
  });
  return formData;
};

const textPrettify = (message: any) => {
  return JSON.stringify(message, null, '\t');
};

const delay = async (delay: number) => await new Promise((resolve) => setTimeout(resolve, delay));

const convertSnakeToCamelCase = (str: string) =>
  str
    .split('_')
    .map((el, index) => (index !== 0 ? el[0].toUpperCase() + el.slice(1) : el))
    .join('');

const getRandomValue = (array: any[]) => array[Math.floor(Math.random() * array.length)];

const replaceObjectValuesByKeywordInKey = (obj: object, keywordInKey: string, replaceValue: string) => {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  const result = Array.isArray(obj) ? [] : {};

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      if (typeof obj[key] === 'object') {
        result[key] = replaceObjectValuesByKeywordInKey(obj[key], keywordInKey, replaceValue);
      } else if (key.toLowerCase().includes(keywordInKey)) {
        result[key] = replaceValue;
      } else {
        result[key] = obj[key];
      }
    }
  }

  return result;
};

const isJSONStringAnObject = (str: string) => {
  try {
    const parsed = JSON.parse(str);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed);
  } catch (e) {
    return false;
  }
};

const isSomeIncludes = (value: string | number, list: string[]) => {
  return list.some((str) => String(value).includes(str));
};

export default {
  formBuilder,
  charCounter,
  splitArrayByIndex,
  extractDomain,
  convertSnakeToCamelCase,
  delay,
  getRandomValue,
  isSomeIncludes,
  stripTags,
  textPrettify,
  replaceObjectValuesByKeywordInKey,
  isJSONStringAnObject,
};
