// 四家走访菜场的现场观察数据（仅四家样本，不外推）
// 原始表见 content/research/现场观察-四家菜场.md

export interface ScreenStopRow {
  id: string;
  passed: number;
  stopped: number;
  rate: number;
}

export const SCREEN_STOP = {
  screens: 4,
  slotsPerMarket: 3,
  slotMinutes: 10,
  stopSeconds: 5,
  markets: [
    { id: 'A', passed: 610, stopped: 13, rate: 2.1 },
    { id: 'B', passed: 580, stopped: 22, rate: 3.8 },
    { id: 'C', passed: 690, stopped: 32, rate: 4.6 },
    { id: 'D', passed: 600, stopped: 19, rate: 3.2 },
  ] satisfies ScreenStopRow[],
  total: { passed: 2480, stopped: 86, rate: 3.5 },
  stallMap: { total: 40, shown: 7, rate: 17.5 },
} as const;

export const SCALE_ORIENTATION = {
  total: 60,
  side: 18,
  toward: 42,
  sideRate: 30,
} as const;

export const RECEIPT_OBS = {
  perMarket: 40,
  total: 160,
  markets: [
    { id: 'A', status: 'ask', proactive: 0, afterAsk: 1, notObtained: 39, cannotPrint: 0 },
    { id: 'B', status: 'ask', proactive: 0, afterAsk: 0, notObtained: 40, cannotPrint: 0 },
    { id: 'C', status: 'ask', proactive: 0, afterAsk: 0, notObtained: 40, cannotPrint: 0 },
    { id: 'D', status: 'cannot', proactive: 0, afterAsk: 0, notObtained: 0, cannotPrint: 40 },
  ],
  totalProactive: 0,
  totalAfterAsk: 1,
  totalNotObtained: 159,
  totalCannotPrint: 40,
  totalNotAskedPrintable: 119,
  afterAskRate: 0.6,
  notObtainedRate: 99.4,
} as const;

export interface LadderStep {
  key: string;
  label: string;
  rate: number;
  evidence: string;
  scope: string;
  source: string;
  color: string;
}

export const USE_LADDER: LadderStep[] = [
  { key: 'weigh', label: '电子秤称重使用', rate: 100, evidence: '4 家都用于称重', scope: '四家', source: 's14', color: 'var(--olive)' },
  { key: 'facing', label: '秤屏朝向顾客', rate: 70, evidence: '42 / 60', scope: '其中一家', source: 's14', color: 'var(--leaf)' },
  { key: 'price', label: '价目屏正常显示', rate: 15.4, evidence: '8 / 52', scope: '其中一家', source: 's13', color: 'var(--carrot)' },
  { key: 'screen', label: '大屏驻足观看', rate: 3.5, evidence: '86 / 2,480', scope: '四家 4 台', source: 's12', color: 'var(--tomato)' },
  { key: 'receipt', label: '小票索要', rate: 0.6, evidence: '1 / 160', scope: '四家', source: 's15', color: 'var(--ink)' },
];

export interface InterviewCount {
  key: string;
  n: number;
  mentions: number;
  approx: boolean;
  items: { label: string; count: number; rate: number }[];
}

export const INTERVIEW_COUNTS: InterviewCount[] = [
  {
    key: 'gaoling',
    n: 12,
    mentions: 30,
    approx: false,
    items: [
      { label: '菜品', count: 18, rate: 60 },
      { label: '环境', count: 9, rate: 30 },
      { label: '其他', count: 3, rate: 10 },
    ],
  },
  {
    key: 'guohe',
    n: 10,
    mentions: 47,
    approx: true,
    items: [
      { label: '菜品', count: 35, rate: 74 },
      { label: '环境', count: 7, rate: 15 },
      { label: '其他', count: 5, rate: 11 },
    ],
  },
  {
    key: 'wuzhong',
    n: 8,
    mentions: 24,
    approx: false,
    items: [
      { label: '菜品', count: 12, rate: 50 },
      { label: '环境', count: 12, rate: 50 },
      { label: '其他', count: 0, rate: 0 },
    ],
  },
];

export const INTERVIEW_TOTAL = {
  markets: INTERVIEW_COUNTS.length,
  people: 30,
  mentions: 101,
  items: { 菜品: 65, 环境: 28, 其他: 8 },
} as const;

export const fmt = (n: number) => n.toLocaleString('en-US');
