// @ts-nocheck
import crypto from 'crypto';
import fs from 'node:fs';
import bigInt from 'big-integer';

const f7912a = [
  3523407757, 2768625435, 1007455905, 1259060791, 3580832660, 2724731650, 996231864, 1281784366, 3705235391, 2883475241,
  852952723, 1171273221, 3686048678, 2897449776, 901431946, 1119744540, 3484811241, 3098726271, 565944005, 1455205971,
  3369614320, 3219065702, 651582172, 1372678730, 3245242331, 3060352845, 794826487, 1483155041, 3322131394, 2969862996,
  671994606, 1594548856, 3916222277, 2657877971, 123907689, 1885708031, 3993045852, 2567322570, 1010288, 1997036262,
  3887548279, 2427484129, 163128923, 2126386893, 3772416878, 2547889144, 248832578, 2043925204, 4108050209, 2212294583,
  450215437, 1842515611, 4088798008, 2226203566, 498629140, 1790921346, 4194326291, 2366072709, 336475711, 1661535913,
  4251816714, 2322244508, 325317158, 1684325040, 2766056989, 3554254475, 1255198513, 1037565863, 2746444292, 3568589458,
  1304234792, 985283518, 2852464175, 3707901625, 1141589763, 856455061, 2909332022, 3664761504, 1130791706, 878818188,
  3110715001, 3463352047, 1466425173, 543223747, 3187964512, 3372436214, 1342839628, 655174618, 3081909835, 3233089245,
  1505515367, 784033777, 2967466578, 3352871620, 1590793086, 701932520, 2679148245, 3904355907, 1908338681, 112844655,
  2564639436, 4024072794, 1993550816, 30677878, 2439710439, 3865851505, 2137352139, 140662621, 2517025534, 3775001192,
  2013832146, 252678980, 2181537457, 4110462503, 1812594589, 453955339, 2238339752, 4067256894, 1801730948, 476252946,
  2363233923, 4225443349, 1657960367, 366298937, 2343686810, 4239843852, 1707062198, 314082080, 1069182125, 1220369467,
  3518238081, 2796764439, 953657524, 1339070498, 3604597144, 2715744526, 828499103, 1181144073, 3748627891, 2825434405,
  906764422, 1091244048, 3624026538, 2936369468, 571309257, 1426738271, 3422756325, 3137613171, 627095760, 1382516806,
  3413039612, 3161057642, 752284923, 1540473965, 3268974039, 3051332929, 733688034, 1555824756, 3316994510, 2998034776,
  81022053, 1943239923, 3940166985, 2648514015, 62490748, 1958656234, 3988253008, 2595281350, 168805463, 2097738945,
  3825313147, 2466682349, 224526414, 2053451992, 3815530850, 2490061300, 425942017, 1852075159, 4151131437, 2154433979,
  504272920, 1762240654, 4026595636, 2265434530, 397988915, 1623188645, 4189500703, 2393998729, 282398762, 1741824188,
  4275794182, 2312913296, 1231433021, 1046551979, 2808630289, 3496967303, 1309403428, 957143474, 2684717064, 3607279774,
  1203610895, 817534361, 2847130659, 3736401077, 1087398166, 936857984, 2933784634, 3654889644, 1422998873, 601230799,
  3135200373, 3453512931, 1404893504, 616286678, 3182598252, 3400902906, 1510651243, 755860989, 3020215367, 3271812305,
  1567060338, 710951396, 3010007134, 3295551688, 1913130485, 84884835, 2617666777, 3942734927, 1969605100, 40040826,
  2607524032, 3966539862, 2094237127, 198489425, 2464015595, 3856323709, 2076066270, 213479752, 2511347954, 3803648100,
  1874795921, 414723335, 2175892669, 4139142187, 1758648712, 534112542, 2262612132, 4057696306, 1633981859, 375629109,
  2406151311, 4167943193, 1711886778, 286155052, 2282172566, 4278190080,
];
const App = 'com.zim';
const BMPVERSION = '3.3.1';
const pathToDevicesFile = 'src/libs/static/devices/devices.json';
const Lang = 'en';
const MIN_RADIX = 2;
const MAX_RADIX = 36;
let startTime;

export function GenerateSensorData(device, androidId) {
  startTime = new Date().getTime() - RandomInt(4000, 8000);
  // let device = GetRandomDevice();
  let sensorData = [];
  let eact = '';
  let orientationData = '';
  let oreintationTimeData = '';
  let oreintationTimeDataValue = '';
  let d = 0;
  let orientationCount = 0;

  let { dctData: motionData, d2, count: motionCount } = GenerateMotionString(BitLengthShift(RandomInt(32, 128)));
  let { tact, vel: touchVel, count: touchSteps } = GenerateTouchEvents();

  let motionTimeArr = GenTimeEvent(motionCount);
  let motionTimeData = CreateMotionPair(motionTimeArr, 0.0).Id;
  let motionTimeDataValue = MotionFirstSendData(motionTimeArr);

  let { sysInfo, deviceId, deviceModel, androidVersion } = GetSystemInfo(device, androidId);

  sensorData.push({ Id: '', Value: BMPVERSION });
  sensorData.push({ Id: '-70', Value: '' });
  sensorData.push({ Id: '-80', Value: '' });
  sensorData.push({ Id: '-100', Value: sysInfo });
  sensorData.push({ Id: '-104', Value: '' });
  sensorData.push({ Id: '-101', Value: GetEventListeners() });
  sensorData.push({ Id: '-102', Value: '' });
  sensorData.push({ Id: '-103', Value: GetBackgroundEvents() });
  sensorData.push({ Id: '-108', Value: '' });
  sensorData.push({ Id: '-112', Value: GetPrefBench(device) });
  sensorData.push({ Id: '-115', Value: GetVerifyStats(touchVel, touchSteps, d, d2, orientationCount, motionCount) });
  sensorData.push({ Id: '-117', Value: tact });
  sensorData.push({ Id: '-120', Value: '' });
  sensorData.push({ Id: '-121', Value: '' });
  sensorData.push({ Id: '-144', Value: oreintationTimeData });
  sensorData.push({ Id: '-160', Value: oreintationTimeDataValue });
  sensorData.push({ Id: '-142', Value: orientationData });
  sensorData.push({ Id: '-145', Value: motionTimeData });
  sensorData.push({ Id: '-161', Value: motionTimeDataValue });
  sensorData.push({ Id: '-143', Value: motionData });
  sensorData.push({ Id: '-150', Value: '1,0' });

  return SerializeBmp(sensorData);
}

function GenerateMotionString(count) {
  return GenerateMotionData(count);
}

function GenerateMotionData(count) {
  const { x: fArr, y: fArr2, z: fArr3 } = GenGenericEvents(count);
  const { x: fArr4, y: fArr5, z: fArr6 } = GenGenericEvents(count);

  const fArr7 = [];
  const fArr9 = [];
  const fArr10 = [];

  for (let i = 0; i < count; i++) {
    fArr[i] = fArr4[i] * randomFloat64(0, 1);
    fArr2[i] = fArr5[i] * randomFloat64(0, 1);
    fArr3[i] = fArr6[i] * randomFloat64(0, 1);
    fArr7[i] = -100;
    fArr9[i] = -100;
    fArr10[i] = -100;
  }

  let a2 = CreateMotionPair(fArr, 0.6000000238418579);
  let a3 = CreateMotionPair(fArr2, 0.6000000238418579);
  let a4 = CreateMotionPair(fArr3, 0.6000000238418579);
  let a5 = CreateMotionPair(fArr4, 0.6000000238418579);
  let a6 = CreateMotionPair(fArr5, 0.6000000238418579);
  let a7 = CreateMotionPair(fArr6, 0.6000000238418579);
  let a8 = CreateMotionPair(fArr7, 0.6000000238418579);
  let a9 = CreateMotionPair(fArr9, 0.6000000238418579);
  let a10 = CreateMotionPair(fArr10, 0.6000000238418579);

  let dctData =
    a2.Id +
    ':' +
    a3.Id +
    ':' +
    a4.Id +
    ':' +
    a5.Id +
    ':' +
    a6.Id +
    ':' +
    a7.Id +
    ':' +
    a8.Id +
    ':' +
    a9.Id +
    ':' +
    a10.Id;
  let d2 =
    Number(a2.Value) +
    Number(a3.Value) +
    Number(a4.Value) +
    Number(a5.Value) +
    Number(a6.Value) +
    Number(a7.Value) +
    Number(a8.Value) +
    Number(a9.Value) +
    Number(a10.Value);

  return { dctData, d2, count };
}

function GenGenericEvents(count) {
  let x = [],
    y = [],
    z = [],
    divider = 1.0 / count,
    prop = 0.0;

  let startAngle = {
    x: Negate(9.78 * randomFloat64(0, 1), RandomBool()),
    y: Negate(9.78 * randomFloat64(0, 1), RandomBool()),
    z: Negate(9.78 * randomFloat64(0, 1), RandomBool()),
  };

  // Get random angle
  let endAngle = {
    x: Negate(9.78 * randomFloat64(0, 1), RandomBool()),
    y: Negate(9.78 * randomFloat64(0, 1), RandomBool()),
    z: Negate(9.78 * randomFloat64(0, 1), RandomBool()),
  };

  // Generate all angles inbetween start and found then put int floats
  for (let i = 0; i < count; i++) {
    if (i == 0) {
      prop = divider / 2;
    } else {
      prop += divider;
    }
    // lerp start, found angle
    let angle = lerp(startAngle, endAngle, lerpProportion(prop));

    x.push(angle.x);
    y.push(angle.y);
    z.push(angle.z);
  }

  return { x, y, z };
}

function Negate(f, should) {
  if (should) {
    return f * -1;
  }
  return f;
}

function randomUint32() {
  const buffer = crypto.randomBytes(4);
  return buffer.readUInt32LE(0);
}

function randomFloat64(minOrMax, max) {
  let min = minOrMax;
  const rndFloat = (randomUint32() + (randomUint32() >>> 11) * 2 ** 32) * 2 ** -53;
  switch (arguments.length) {
    case 0:
      return rndFloat;
    case 1:
      max = minOrMax;
      min = 0;
      break;
    case 2:
      if (minOrMax > max) {
        min = max;
        max = minOrMax;
      }
      break;
  }
  return min + rndFloat * (max - min);
}

function RandomBool() {
  return Math.random() >= 0.5;
}

function lerpProportion(x) {
  const a = randomFloat64(0, 1) * (2.0 - 0.5) + 0.5;
  const b = randomFloat64(0, 1) * (2.0 - 0.5) + 0.5;
  return a * Math.pow(x, b);
}

function lerp(start, end, t) {
  return {
    x: start.x + (end.x - start.x) * t,
    y: start.y + (end.y - start.y) * t,
    z: start.z + (end.z - start.z) * t,
  };
}

function CreateMotionPair(array, f12) {
  let length = array.length;
  let fArr2 = array;
  let motionPair = {};
  let a4 = LowHigh(array);
  let lower = a4.Id;
  let higher = a4.Value;
  let a5 = ShortenBmpHash(BmpHash(array, lower, higher));
  let a6 = HashF7(a5);
  let a7 = Normalize(lower);
  let a8 = Normalize(higher);

  let apVar = `2;${a7.toFixed(2)};${a8.toFixed(2)};${a6};${a5}`;
  let longValue = Number(a7 * 100 + a8 * 100) + a6;
  motionPair = {
    Id: apVar,
    Value: longValue,
  };
  let intValue = a5.length;

  if (BitCount(length) == 1) {
    aeA(fArr2, 0, length, new Array(length).fill(0.0));
    agA(fArr2, f12);
    let f13 = fArr2[0];
    let fArr3 = fArr2.slice(1);
    let lhPair = LowHigh(fArr3);
    let floatValue3 = lhPair.Id;
    let floatValue4 = lhPair.Value;
    let a16 = ShortenBmpHash(BmpHash(fArr3, floatValue3, floatValue4));
    let a17 = HashF7(a16);
    let a18 = Normalize(floatValue3);
    let a19 = Normalize(floatValue4);
    let a20 = Normalize(f13);

    let intValue2 = a16.length;
    let longValue2 = Math.round(a20 * 100.0 + a19 * 100.0 + a18 * 100.0) + a17;
    let apVar2 = `1;${a18.toFixed(2)};${a19.toFixed(2)};${a20.toFixed(2)};${a17};${a16}`;
    let altMotionPair = {
      Id: apVar2,
      Value: longValue2,
    };
    if (intValue - intValue2 >= 20) {
      motionPair = altMotionPair;
    }
  }

  return motionPair;
}

function LowHigh(fArr) {
  let low = fArr[0];
  let high = fArr[0];

  for (let i = 0; i < fArr.length; i++) {
    let f3 = fArr[i];
    if (f3 < low) {
      low = f3;
    } else if (f3 > high) {
      high = f3;
    }
  }
  return { Id: low, Value: high };
}

function ShortenBmpHash(str) {
  let sb = '';
  const length = str.length;
  let chars = str.split('').map((char) => char.charCodeAt(0));
  let i = 0;

  while (i < length) {
    let i2 = i + 1;
    let charAt = chars[i];
    let i3 = 1;

    while (i2 < length && charAt == chars[i2]) {
      i3++;
      i2++;
    }
    if (i3 > 1) {
      sb += i3.toString();
    }
    sb += String.fromCharCode(charAt);
    i = i2;
  }
  return sb;
}

function BmpHash(fArr, lower, higher) {
  let sb = '';
  let length = fArr.length;
  let f3 = (higher - lower) / 60.0;

  for (let i = 0; i < length; i++) {
    let floor = String.fromCharCode(Math.floor((fArr[i] - lower) / f3) + 65);
    if (fArr[i] == higher) {
      floor = '}';
    }
    if (floor == '\\') {
      floor = '.';
    } else if (floor == '.') {
      floor = '\\';
    }
    sb += floor;
  }
  return sb;
}

function HashF7(str) {
  const length = str.length;
  const chars = str.split('').map((char) => char.charCodeAt(0));
  let j = 0;
  for (let i = 0; i < length; i++) {
    let j2 = shiftRight(j, 8);
    let x = xor(255 & j, chars[i]);
    j = xor(j2, f7912a[x]);
  }
  return j;
}

function Normalize(f) {
  return Math.round(f * 100.0) / 100.0;
}

function BitCount(n) {
  let count = 0;
  while (n != 0) {
    count += n & 1;
    n = shiftRight(n, 1);
  }
  return count;
}

function aeA(fArr, i12, i13, fArr2) {
  if (i13 === 1) {
    return;
  }
  const i14 = Math.floor(i13 / 2);
  for (let i15 = 0; i15 < i14; i15++) {
    const i16 = i12 + i15;
    const f12 = fArr[i16];
    const f13 = fArr[i12 + i13 - 1 - i15];
    fArr2[i16] = f12 + f13;
    fArr2[i16 + i14] = (f12 - f13) / (Math.cos(((i15 + 0.5) * Math.PI) / i13) * 2);
  }
  aeA(fArr2, i12, i14, fArr);
  const i17 = i12 + i14;
  aeA(fArr2, i17, i14, fArr);
  for (let i18 = 0; i18 < i14 - 1; i18++) {
    const i19 = i18 * 2 + i12;
    const i22 = i12 + i18;
    fArr[i19 + 0] = fArr2[i22];
    const i23 = i22 + i14;
    fArr[i19 + 1] = fArr2[i23] + fArr2[i23 + 1];
  }
  const i24 = i12 + i13;
  fArr[i24 - 2] = fArr2[i17 - 1];
  const i25 = i24 - 1;
  fArr[i25] = fArr2[i25];
}

function agA(fArr, f12) {
  const length = fArr.length;
  const fArr2 = fArr.map((f) => Math.abs(f));
  fArr2.sort((a, b) => a - b);
  const floatValue = fArr2[Math.floor(length - 1) * f12];
  for (let i13 = 0; i13 < length; i13++) {
    if (Math.abs(fArr[i13]) < floatValue) {
      fArr[i13] = 0.0;
    }
  }
  return floatValue;
}

function BitLengthShift(j) {
  if (j === 0) return 0;
  let j2 = j | shiftRight(j, 1);
  let j3 = j2 | shiftRight(j2, 2);
  let j4 = j3 | shiftRight(j3, 4);
  let j5 = j4 | shiftRight(j4, 8);
  let j6 = j5 | shiftRight(j5, 16);
  return j6 - shiftRight(j6, 1);
}

function RandomInt(min, max) {
  return Math.round(Math.random() * (max - min)) + min;
}

function GenerateTouchEvents() {
  let tact = '';
  let count = RandomInt(1, 7);
  let vel = 0;

  for (let i = 0; i < count; i++) {
    let time = Math.round(30 * randomFloat64(0, 1));
    let action = 1;

    if (i == 0 || randomFloat64(0, 1) >= 0.75) {
      time = Math.round(1500 * randomFloat64(0, 1));
      action = 2;
      tact += `${action},${time},0,0,1,1,1,-1;`;
    } else if (RandomBool()) {
      action = 3;
      tact += `${action},${time},0,0,1,1,1,-1;`;
    } else {
      tact += `${action},${time},0,0,1,1,1,-1;`;
    }
    vel = vel + time + action;
  }

  return { tact, vel, count };
}

function GenTimeEvent(count) {
  let timeArr = [];

  for (let i = 0; i < count; i++) {
    timeArr.push(200.0);
  }

  return timeArr;
}

function MotionFirstSendData(fArr) {
  let ap2 = '';
  for (let i = 0; i < 3; i++) {
    let randomIndex = RandomInt(0, fArr.length);
    if (randomIndex == 0) {
      i--;
      continue;
    }
    ap2 = randomIndex + ',' + fArr[randomIndex] + ';';
  }
  ap2 = ap2.slice(0, ap2.length - 1);
  return ap2;
}

function GetSystemInfo(device, androidId) {
  let orientation = 1;
  let keyboard = 0;
  let adbEnabled = 1;
  let batteryLevel = RandomInt(1, 100);
  let accelerometerRotation = 1;

  // let androidId = GenIfv(device.BUILD.VERSION.SDK_INT);

  let systemInfo = '-1,uaend,-1';
  systemInfo += `,${device.SCREEN.heightPixels}`;
  systemInfo += `,${device.SCREEN.widthPixels},1`;
  systemInfo += `,${batteryLevel}`;
  systemInfo += `,${orientation}`;
  systemInfo += `,${UrlEncode(Lang)}`;
  systemInfo += `,${UrlEncode(device.BUILD.VERSION.RELEASE)}`;
  systemInfo += `,${accelerometerRotation}`;
  systemInfo += `,${UrlEncode(device.BUILD.MODEL)}`;
  systemInfo += `,${UrlEncode(device.BUILD.BOOTLOADER)}`;
  systemInfo += `,${UrlEncode(device.BUILD.HARDWARE)}`;
  systemInfo += `,-1`;
  systemInfo += `,${App}`;
  systemInfo += `,-1,-1`;
  systemInfo += `,${androidId}`;
  systemInfo += `,-1`;
  systemInfo += `,${keyboard}`;
  systemInfo += `,${adbEnabled}`;
  systemInfo += `,${UrlEncode(device.BUILD.VERSION.CODENAME)}`;
  systemInfo += `,${UrlEncode(device.BUILD.VERSION.INCREMENTAL)}`;
  systemInfo += `,${device.BUILD.VERSION.SDK_INT}`;
  systemInfo += `,${UrlEncode(device.BUILD.MANUFACTURER)}`;
  systemInfo += `,${UrlEncode(device.BUILD.PRODUCT)}`;
  systemInfo += `,${UrlEncode(device.BUILD.TAGS)}`;
  systemInfo += `,${UrlEncode(device.BUILD.TYPE)}`;
  systemInfo += `,${UrlEncode(device.BUILD.USER)}`;
  systemInfo += `,${UrlEncode(device.BUILD.DISPLAY)}`;
  systemInfo += `,${UrlEncode(device.BUILD.BOARD)}`;
  systemInfo += `,${UrlEncode(device.BUILD.BRAND)}`;
  systemInfo += `,${UrlEncode(device.BUILD.DEVICE)}`;
  systemInfo += `,${UrlEncode(device.BUILD.FINGERPRINT)}`;
  systemInfo += `,${UrlEncode(device.BUILD.HOST)}`;
  systemInfo += `,${UrlEncode(device.BUILD.ID)}`;
  return {
    sysInfo: `${systemInfo},${Ab(systemInfo)},${INegate(randInt31(), RandomBool())},${startTime / 2}`,
    deviceId: androidId,
    androidVersion: device.BUILD.VERSION.RELEASE,
    deviceModel: device.BUILD.MODEL,
  };
}

function isAvailableAndroidVersion(version, minVersion = 8) {
  const majorVersion = version.split('')[0];
  if (Number(majorVersion) >= minVersion) {
    return true;
  }
  return false;
}

export function GetRandomDevice(num = 0) {
  // const minAndroidVersion = 8; // app required
  // for (;;) {
  //   const devices = loadDevices(pathToDevicesFile);
  //   const device = devices[num];
  //   if (device?.BUILD?.VERSION?.RELEASE && device?.BUILD?.MODEL && device?.BUILD?.FINGERPRINT) {
  //     const isAvailableVersion = isAvailableAndroidVersion(device.BUILD.VERSION.RELEASE, minAndroidVersion);
  //     console.log('🚀 ~ isAvailableVersion:', isAvailableVersion)
  //     if (isAvailableVersion) {
  //       return device;
  //     }
  //   }
  // }
  const devices = loadDevices(pathToDevicesFile);
  const device = devices[num];
  return device;
  // const devices = loadDevices(pathToDevicesFile);
  // const device = devices[num || RandomInt(0, devices.length - 1)];
  // return device;
  // return devices[0];
}

function loadDevices(path) {
  const text = fs.readFileSync(path, 'utf-8');
  return JSON.parse(text);
}

export function GenIfv(sdkInt) {
  if (sdkInt >= 26) {
    return GenAndroidId();
  }
  return crypto.randomUUID();
}

function GenAndroidId() {
  const randomUint64 = () => {
    const buffer = crypto.randomBytes(8);
    return buffer.readBigUInt64LE();
  };

  const randomNumber = randomUint64();
  const hexString = randomNumber.toString(16).toUpperCase();
  return ('0'.repeat(16 - hexString.length) + hexString).toLowerCase();
}

function UrlEncode(s) {
  return encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16));
}

function isLetter(char) {
  let regex = /^[a-zA-Z]+$/;
  return regex.test(char);
}

function Ab(t) {
  let a = 0;
  for (let e = 0; e < t.length; e++) {
    let n = t.charCodeAt(e);
    if (n < 128) {
      a += n;
    }
  }
  return a;
}

function INegate(f, should) {
  if (should) {
    return -f;
  }
  return f;
}

function randInt31() {
  const randomBytes = crypto.randomBytes(4);
  const number =
    shiftLeft(randomBytes[0], 24) | shiftLeft(randomBytes[1], 16) | shiftLeft(randomBytes[2], 8) | randomBytes[3];
  return number & 0x7fffffff;
}

function GetEventListeners() {
  return 'do_en,dm_en,t_en';
}

function GetBackgroundEvents() {
  let actions = [2, 3];
  let maxStep = 5;
  let minStep = 1;
  let maxDx = 1495;
  let minDx = 100;
  let steps = RandomInt(minStep, maxStep);
  let startTs = startTime;
  let data = '';

  if (RandomBool()) {
    steps /= 2;
  }

  for (let i = 0; i < steps; i++) {
    let dx = RandomInt(minDx, maxDx);
    data += `${actions[RandomInt(0, actions.length - 1)]},${startTs + dx};`;
    startTs += dx;
  }

  if (data.length == 0) {
    let dx = RandomInt(minDx, maxDx);
    data += `${actions[RandomInt(0, actions.length - 1)]},${startTs + dx};`;
  }

  return data;
}

function GetPrefBench(device) {
  let prefBenchmarks = device.PERF_BENCH;

  if (!prefBenchmarks?.length) {
    return '17,906,59,822,89000,898,46300,462,3269';
  }
  if (prefBenchmarks?.length == 1) {
    return prefBenchmarks[0];
  }
  return prefBenchmarks[RandomInt(0, prefBenchmarks.length - 1)];
}

function GetVerifyStats(touchVel, touchSteps, d, d2, shifta, shiftb) {
  let time = new Date().getTime() - startTime;
  let longValue = d2 + touchVel + d + 0;

  let r1 = RandomInt(4, 16) * 1000;
  let r2 = RandomInt(53, 253) * 1000;
  return `0,${touchVel},${d},${d2},${longValue},${time},0,${touchSteps},${shifta},${shiftb},${r1},${r2},0,${FeistelEncode(longValue, touchSteps + shifta + shiftb, time)},${startTime}`;
}

function FeistelEncode(longValue, eventCount, key) {
  let var0 = or(and(eventCount, 0xffffffff), shiftLeft(longValue, 32));
  let var2 = key;
  let var3 = var0;
  let var5 = shiftRight(var0, 32);
  let var4 = 0;

  while (true) {
    let var6 = var4;
    if (var4 >= 16) {
      let var9 = var5;
      var0 = var3;
      return or(shiftLeft(var9, 32), and(var0, 0xffffffff));
    }
    var4++;
    var6 = xor(xor(var5, var2), var3);
    var2 *= 2;
    var5 = var3;
    var3 = var6;
  }
}

function SerializeBmp(pairs) {
  return pairs.map((pair) => (pair.Id ? `-1,2,-94,${pair.Id},${pair.Value}` : `${pair.Value}`)).join('');
}

function ForDigit(digit, radix) {
  if (digit >= radix || digit < 0) {
    return String.fromCharCode(0);
  }

  if (radix < MIN_RADIX || radix > MAX_RADIX) {
    return String.fromCharCode(0);
  }

  if (digit < 10) {
    return String.fromCharCode('0' + digit);
  }

  return String.fromCharCode('a' - 10 + digit);
}

function xor(num1, num2) {
  return Number(bigInt(num1).xor(num2));
}
function shiftRight(num1, num2): any {
  let num = BigInt(num1);
  let shifted = num >> BigInt(num2);
  return shifted.toString();
}

function shiftLeft(num1, num2) {
  let num = BigInt(num1);
  let shifted = (num << BigInt(num2)) & BigInt('18446744073709551615');
  return shifted.toString();
}
function and(num1, num2) {
  return (BigInt(num1) & BigInt(num2)).toString();
}
function or(num1, num2) {
  return (BigInt(num1) | BigInt(num2)).toString();
}
