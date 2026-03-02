import crypto from 'crypto';
import appConfig from '@app-config';
import cryptoJS from 'crypto-js';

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

export const decryptAesCbcPkcs7 = (cipherText: string) => {
  const iv = appConfig().crmControlService.auth.key.substring(0, 32);

  const decrypted = cryptoJS.AES.decrypt(
    { ciphertext: cryptoJS.enc.Base64.parse(cipherText) },
    cryptoJS.enc.Hex.parse(appConfig().crmControlService.auth.key),
    {
      iv: cryptoJS.enc.Hex.parse(iv),
      mode: cryptoJS.mode.CBC,
      padding: cryptoJS.pad.Pkcs7,
    },
  ).toString(cryptoJS.enc.Utf8);

  return decrypted;
};
