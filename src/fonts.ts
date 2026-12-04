import { loadFont as loadNotoSansSC } from '@remotion/google-fonts/NotoSansSC';
import { loadFont as loadBarlowCondensed } from '@remotion/google-fonts/BarlowCondensed';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const notoSansSC = loadNotoSansSC('normal', {
  weights: ['700', '900'],
  ignoreTooManyRequestsWarning: true,
});

const barlowCondensed = loadBarlowCondensed('italic', {
  weights: ['700'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['600', '700'],
  subsets: ['latin'],
});

export const FONT_CJK = `${notoSansSC.fontFamily}, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`;
export const FONT_CONDENSED_ITALIC = `${barlowCondensed.fontFamily}, "DIN Condensed", "Arial Narrow", sans-serif`;
export const FONT_LATIN = `${inter.fontFamily}, -apple-system, BlinkMacSystemFont, sans-serif`;
