import crypto from 'crypto';
import appConfig from 'src/config/app/app.config';

export const encryptAes256CbcBase64 = (str: string) => {
  const iv = crypto.randomBytes(appConfig().crypto.vector);
  const cipher = crypto.createCipheriv('aes-256-cbc', appConfig().crypto.secretKey, iv);
  let encrypted = cipher.update(str, 'utf8', 'base64');
  encrypted += cipher.final('base64');
  return Buffer.from(`${iv.toString('base64')}:${encrypted}`).toString('base64');
};

export const decryptAes256CbcBase64 = (str: string) => {
  const [ivStr, encrypted] = Buffer.from(str, 'base64').toString('utf-8').split(':');
  const iv = Buffer.from(ivStr, 'base64');
  const decipher = crypto.createDecipheriv('aes-256-cbc', appConfig().crypto.secretKey, iv);
  let decrypted = decipher.update(encrypted, 'base64', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
};
