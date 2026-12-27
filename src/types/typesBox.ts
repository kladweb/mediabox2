import { useTranslation } from "react-i18next";

export type PropsImg = {
  image: string;
}

export type PropsCinema = {
  cinema: string;
  devicesPage: string
}

export type PropsDevice = {
  device: string
}

export type PropsPlayer = {
  player: string
}

export type PropsOperator = {
  operator: string;
}

export type PropsListChannels = {
  operator: string;
  activeCard: string;
  handlerList: (isActive: boolean, operator: string) => void
}

export type PropsLoader = {
  isOpenLoader: boolean;
}

export type PropsService = {
  textInfo: string,
  pageNavigation: string,
  nameService: string,
  descriptionService: string
}

export type PropsImageChannel = {
  index: number,
  srcImgChannel: string,
  altImgChannel: string,
  nameImgChannel: string
}

export interface ITranslate {
  t: ReturnType<typeof useTranslation>['t']
}

export interface ITranslateI18n {
  t: ReturnType<typeof useTranslation>['t'],
  i18n: ReturnType<typeof useTranslation>['i18n'],
}

export interface ILinks {
  linkOfficial?: string
  link4PDA?: string,
  linkFast?: string,
}

export interface ILocales {
  en: { title: string },
  ru: { title: string }
}

export type ILocale = 'en' | 'ru';

export interface Idevices {
  boxes: string[],
  smarttv: string[]
}

export interface IplayersAll {
  ottnavigator: string,
  ottplayfoss: string,
  ottplaybyalex: string,
  televizo: string,
  ottplayer: string,
  ssiptv: string,
  flexiptv: string,
  riptv: string,
}

export interface Iplayers {
  androidtvbox: string[],
  appletv: string[],
  lgsmarttv: string[],
  samsungsmarttv: string[],
  androidtv: string[],
}

export interface Icinemas {
  androidtvbox: {
    lampaandroid: string,
    hdvideobox: string,
  },
  smarttv: {
    lampasmarttv: string,
  },
  browser: {
    lampabrowser: string
  }
}

type IOperator = {
  name: string,
  links: string[],
  // linksDirect: string[],
  epg: string,
}

export interface Ioperators {
  // mediabox: IOperator,
  ilooktv: IOperator,
  sharavoz: IOperator,
  viplime: IOperator,
  // domavip: IOperator,
  cbilling: IOperator,
  kineskopclub: IOperator,
  tvteam: IOperator,
  russkoetv: IOperator,
}

export interface IManualsTree {
  iptv: {
    boxes: Record<string, string[]>;
    smarttv: Record<string, string[]>;
  };
  media: {
    androidtvbox: Record<string, string>;
    smarttv: Record<string, string>;
    browser: Record<string, string>;
  };
}

export type TManualsSection = keyof IManualsTree;

export type TDevicesPage = {
  [K in keyof IManualsTree]: keyof IManualsTree[K]
}[keyof IManualsTree];

// export type ContextCategoriesType = { [index: string]: any };
