import mscLib from '@sea-line-domains/msc.json';
import cmaCgmLib from '@sea-line-domains/cma-cgm.json';
import coscoShippingLib from '@sea-line-domains/cosco-shipping.json';
import evergreenLib from '@sea-line-domains/evergreen.json';
import hapagLloydLib from '@sea-line-domains/hapag-lloyd.json';
import maerskLib from '@sea-line-domains/maersk.json';
import oneLib from '@sea-line-domains/one.json';
import ooclLib from '@sea-line-domains/oocl.json';
import yangMingLib from '@sea-line-domains/yang-ming.json';
import zimLib from '@sea-line-domains/zim.json';
import { SeaLinesDomains } from '@types';

export const seaLinesDomains: SeaLinesDomains = {
  msc: mscLib,
  cma_cgm: cmaCgmLib,
  cosco_shipping: coscoShippingLib,
  evergreen: evergreenLib,
  hapag_lloyd: hapagLloydLib,
  maersk: maerskLib,
  one: oneLib,
  oocl: ooclLib,
  yang_ming: yangMingLib,
  zim: zimLib,
};
