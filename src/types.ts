import { z } from 'zod';

export const subtitleItemSchema = z.object({
  text: z.string(),
  startFrame: z.number().int().nonnegative(),
  endFrame: z.number().int().nonnegative(),
});

export const cardSplitSchema = z.object({
  topBadgeZh: z.string(),
  topBadgeEn: z.string(),
  subHeadline: z.string(),
  initialCardTitle: z.string(),
  leftCardTitle: z.string(),
  leftCardSubtitle: z.string(),
  rightCardTitle: z.string(),
  rightCardSubtitle: z.string(),
  centerAccent: z.string(),
  subtitles: z.array(subtitleItemSchema),
  chapters: z.array(z.string()).min(1),
  activeChapterIndex: z.number().int().nonnegative(),
  progressStart: z.number().min(0).max(1),
  progressEnd: z.number().min(0).max(1),
});

export type CardSplitProps = z.infer<typeof cardSplitSchema>;

export const DEFAULT_CARD_SPLIT_PROPS: CardSplitProps = {
  topBadgeZh: '风险价差',
  topBadgeEn: 'RISK GAP',
  subHeadline: '错误 ≠ 同一种风险',
  initialCardTitle: '错误',
  leftCardTitle: '多 · 可撤回',
  leftCardSubtitle: 'LOW REVERSAL COST',
  rightCardTitle: '少 · 高代价',
  rightCardSubtitle: 'HIGH CONSEQUENCE',
  centerAccent: '两种错误',
  subtitles: [
    { text: '它真正说明的是，', startFrame: 0, endFrame: 32 },
    { text: '错误也分两种。', startFrame: 43, endFrame: 75 },
  ],
  chapters: ['验收瓶颈', '注意力', '风险价差', '分层审核', '提醒噪音', '把时间还人'],
  activeChapterIndex: 2,
  progressStart: 645 / 1280,
  progressEnd: 665 / 1280,
};
