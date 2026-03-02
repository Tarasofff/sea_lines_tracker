import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cookie, DeviceFingerPrint, DeviceBuild } from 'src/database/entities';
import { Repository } from 'typeorm';
import { ApiCookies } from 'src/libs/types';
import helpers from 'src/core/helpers';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';

@Injectable()
export class CookieService {
  constructor(
    @InjectRepository(Cookie) private readonly cookieRepository: Repository<Cookie>,
    @InjectRepository(DeviceFingerPrint) private readonly deviceRepository: Repository<DeviceFingerPrint>,
    private readonly fetchService: FetchService,
  ) {}

  // private getCookieValue(cookieString: string, cookieName: string) {
  //   const regex = new RegExp(`${cookieName}=([^;]*)`);
  //   const match = cookieString.match(regex);
  //   return match ? match.at(1) : null;
  // }

  // private async getPrimaryCookies(androidId: string, build: DeviceBuild): Promise<ApiCookies> {
  //   const headers = {
  //     'Accept-Charset': 'UTF-8',
  //     'User-Agent': `Dalvik/2.1.0 (Linux; U; Android ${build.version.release}; ${build.model} Build/${build.identifier})`,
  //     Uuid: androidId,
  //     Host: 'zmap.zim.com',
  //     'Accept-Encoding': 'gzip',
  //     Connection: 'Keep-Alive',
  //   };

  //   const response = await this.fetchService.fetch('https://zmap.zim.com/prod/publiczimobile/translations/en', {
  //     method: 'GET',
  //     headers,
  //   });

  //   const extractCookie = response?.headers.get('set-cookie');
  //   return {
  //     dtCookie: this.getCookieValue(extractCookie, 'dtCookie'),
  //     _abck: this.getCookieValue(extractCookie, '_abck'),
  //     ak_bmsc: this.getCookieValue(extractCookie, 'ak_bmsc'),
  //     bm_sz: this.getCookieValue(extractCookie, 'bm_sz'),
  //   };
  // }

  // private async getSecondaryCookies(build: DeviceBuild, primaryCookie: ApiCookies): Promise<ApiCookies> {
  //   const buildCookie = helpers.cookieBuilder<ApiCookies>(primaryCookie);
  //   const headers = {
  //     'Accept-Charset': 'UTF-8',
  //     'User-Agent': `ZIM Shipping/2.3.1 (Android ${build.version.release}; ${build.model})`,
  //     Host: 'www.zim.com',
  //     'Accept-Encoding': 'gzip',
  //     Connection: 'Keep-Alive',
  //     Pragma: 'no-cache',
  //     'Cache-Control': 'no-cache',
  //     cookie: buildCookie,
  //   };

  //   const response = await this.fetchService.fetch('https://www.zim.com/api/v2/Countries/Get', {
  //     method: 'GET',
  //     headers,
  //   });

  //   const extractCookie = response?.headers.get('set-cookie');

  //   return {
  //     dtCookie: this.getCookieValue(extractCookie, 'dtCookie') || primaryCookie.dtCookie,
  //     ak_bmsc: this.getCookieValue(extractCookie, 'ak_bmsc') || primaryCookie.ak_bmsc,
  //     bm_sv: this.getCookieValue(extractCookie, 'bm_sv'),
  //   };
  // }

  // async getCookies(deviceId: number) {
  //   const device = await this.deviceRepository.findOne({
  //     where: { id: deviceId },
  //     relations: { cookie: true, build: { version: true } },
  //   });

  //   if (device.cookie) return device.cookie;

  //   const primaryCookies = await this.getPrimaryCookies(device.deviceIdentifier, device.build);
  //   const secondaryCookies = await this.getSecondaryCookies(device.build, primaryCookies);

  //   return this.cookieRepository.save({
  //     device,
  //     dtCookie: secondaryCookies.dtCookie,
  //     _abck: primaryCookies._abck,
  //     ak_bmsc: secondaryCookies.ak_bmsc,
  //     bm_sz: primaryCookies.bm_sz,
  //     bm_sv: secondaryCookies.bm_sv,
  //   });
  // }
}
