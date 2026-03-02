// @ts-nocheck
import crypto from 'crypto';

export class AkamaiEncryptSensor {
  #keyPub;
  constructor(keString) {
    this.#keyPub = `-----BEGIN PUBLIC KEY-----\n${keString}\n-----END PUBLIC KEY-----`;
  }

  encryptSensor(str) {
    const data = this.#initEncryptKey();
    const encrypted = this.#aesEncrypt(str, data.aesKey, data.aesIv);

    let collector = Buffer.concat([data.aesIv, encrypted]);

    const hmac = crypto.createHmac('sha256', data.hmacKey).update(collector).digest();
    collector = Buffer.concat([collector, hmac]);
    const encryptedSensor = collector.toString('base64');

    return `3,a,${data.aesKeyEncrypted},${data.hmacKeyEncrypted}$${encryptedSensor}$1000,1000,1000`;
  }

  #initEncryptKey() {
    const data = {
      aesKey: crypto.randomBytes(16),
      aesIv: crypto.randomBytes(16),
      hmacKey: crypto.randomBytes(32),
      aesKeyEncrypted: '',
      hmacKeyEncrypted: '',
    };
    data.aesKeyEncrypted = this.#encryptWithPublicKey(data.aesKey);
    data.hmacKeyEncrypted = this.#encryptWithPublicKey(data.hmacKey);
    return data;
  }

  #encryptWithPublicKey(buffer) {
    const encrypted = crypto.publicEncrypt(
      {
        key: this.#keyPub,
        padding: 1,
        oaepHash: 'sha256',
      },
      buffer,
    );
    return encrypted.toString('base64');
  }

  #aesEncrypt(src, key, iv) {
    const cipher = crypto.createCipheriv('aes-128-cbc', key, iv);
    let encrypted = cipher.update(src, 'utf8');
    return Buffer.concat([encrypted, cipher.final()]);
  }
}
