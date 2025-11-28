import { palette } from './theme';

export type TemplateStep = {
  id: string;
  label: string;
  mechanic: 'listen' | 'match' | 'pick' | 'drag' | 'chant';
  duration: string;
  goal: string;
  reward: string;
};

export type TemplateSchema = {
  slug: string;
  name: string;
  tagline: string;
  accent: string;
  background: string;
  mascot: string;
  sparkle: string;
  contentPack: string[];
  promise: string;
  rounds: number;
  steps: TemplateStep[];
};

export const templateSchemas: Record<string, TemplateSchema> = {
  'word-magic': {
    slug: 'word-magic',
    name: '模板 A · 认识新单词',
    tagline: '大图 + 音效 + 跟读',
    accent: palette.gold,
    background: palette.peach,
    mascot: '🦁',
    sparkle: '✨',
    contentPack: ['cat', 'dog', 'bird'],
    promise: '在 60 秒内认识 3 个动物，敢跟读就给星星。',
    rounds: 10,
    steps: [
      {
        id: 'listen',
        label: '听声音',
        mechanic: 'listen',
        duration: '10s',
        goal: '播放慢速单词，吸引注意力',
        reward: '背景泡泡随节奏跳动',
      },
      {
        id: 'look',
        label: '看图指一指',
        mechanic: 'pick',
        duration: '20s',
        goal: '让孩子用手指着屏幕的动物',
        reward: '被指中的动物放大+眨眼',
      },
      {
        id: 'say',
        label: '跟着说',
        mechanic: 'chant',
        duration: '20s',
        goal: '假录音也行，先养成张口',
        reward: '每次出声飘 1 颗星',
      },
    ],
  },
  'sound-chase': {
    slug: 'sound-chase',
    name: '模板 B · 听音找图',
    tagline: '音 → 图 快速热身',
    accent: palette.sky,
    background: palette.bubble,
    mascot: '🐱',
    sparkle: '💦',
    contentPack: ['cat', 'pig', 'cow'],
    promise: '3 题听音匹配，错了会提示特征，再给一次机会。',
    rounds: 12,
    steps: [
      {
        id: 'play',
        label: '播声音',
        mechanic: 'listen',
        duration: '8s',
        goal: '音频 + 声效，孩子注意力集中',
        reward: '音波圈圈扩散',
      },
      {
        id: 'pick',
        label: '点图片',
        mechanic: 'match',
        duration: '12s',
        goal: '三张卡片里找对的动物',
        reward: '点对有小星星飞到头像',
      },
      {
        id: 'hint',
        label: '错了提示',
        mechanic: 'match',
        duration: '10s',
        goal: '提示颜色 / 声音特征后再选',
        reward: '提示完卡片晃动一下',
      },
    ],
  },
  'picture-pick': {
    slug: 'picture-pick',
    name: '模板 C · 看图选单词',
    tagline: '图 → 词 配对',
    accent: palette.neon,
    background: palette.ocean,
    mascot: '🐣',
    sparkle: '🌟',
    contentPack: ['duck', 'hen', 'goat'],
    promise: '练习认字形，连对 3 个放彩带。',
    rounds: 9,
    steps: [
      {
        id: 'show',
        label: '展示图片',
        mechanic: 'pick',
        duration: '10s',
        goal: '大图 + 动画吸引',
        reward: '图片呼吸放大',
      },
      {
        id: 'choose',
        label: '选单词',
        mechanic: 'pick',
        duration: '15s',
        goal: '三个单词选项，点击反馈',
        reward: '对了会掉彩纸，错了摇摇头',
      },
      {
        id: 'combo',
        label: '连对奖励',
        mechanic: 'match',
        duration: '10s',
        goal: '连续 3 题对就弹出彩带',
        reward: '彩带 + “耶”音效',
      },
    ],
  },
  'spelling-blocks': {
    slug: 'spelling-blocks',
    name: '模板 D · 拼一拼',
    tagline: '字母积木拖动',
    accent: palette.coral,
    background: palette.melon,
    mascot: '🦊',
    sparkle: '🧊',
    contentPack: ['cat', 'sun', 'bus'],
    promise: '拆成方块，拖一拖拼起来，拼对有烟花。',
    rounds: 8,
    steps: [
      {
        id: 'split',
        label: '切分字母',
        mechanic: 'drag',
        duration: '8s',
        goal: '把单词拆成积木，孩子看到形状',
        reward: '积木左右浮动像漂在水上',
      },
      {
        id: 'drag',
        label: '拖动排序',
        mechanic: 'drag',
        duration: '18s',
        goal: '拖到正确顺序，首尾有磁吸动画',
        reward: '拼好闪电特效',
      },
      {
        id: 'say',
        label: '读出来',
        mechanic: 'chant',
        duration: '10s',
        goal: '一起读一遍，录音可选',
        reward: '读完会给“棒棒糖”贴纸',
      },
    ],
  },
  'sentence-chant': {
    slug: 'sentence-chant',
    name: '模板 E · 跟读一句话',
    tagline: '句子跟读 + 故事背景',
    accent: palette.gold,
    background: palette.violet,
    mascot: '🐰',
    sparkle: '🎈',
    contentPack: ['This is a cat.', 'This is a cow.'],
    promise: '一句话收尾，配背景故事图，跟读后撒彩带。',
    rounds: 6,
    steps: [
      {
        id: 'scene',
        label: '出场景',
        mechanic: 'listen',
        duration: '8s',
        goal: '背景插画 + 环境音',
        reward: '云朵慢慢飘动',
      },
      {
        id: 'chant',
        label: '跟读一句',
        mechanic: 'chant',
        duration: '16s',
        goal: '语速慢 + 低龄语调，鼓励模仿',
        reward: '声波条跳动，听到声音就亮',
      },
      {
        id: 'celebrate',
        label: '庆祝',
        mechanic: 'match',
        duration: '8s',
        goal: '完成后彩带 + 贴纸',
        reward: '彩带雨 + “太棒了”语音',
      },
    ],
  },
  'letter-drop': {
    slug: 'letter-drop',
    name: '模板 F · 手眼互动',
    tagline: '听音 + 拖字母',
    accent: palette.neon,
    background: palette.lime,
    mascot: '🧩',
    sparkle: '💫',
    contentPack: ['xixi'],
    promise: '听一遍单词，把散落的字母拖到正确位置，自动播报帮孩子建立音形连结。',
    rounds: 7,
    steps: [
      {
        id: 'speak',
        label: '自动播报',
        mechanic: 'listen',
        duration: '6s',
        goal: '自动读出单词，吸引注意力',
        reward: '播放时进度条亮起',
      },
      {
        id: 'drag',
        label: '拖拽匹配',
        mechanic: 'drag',
        duration: '18s',
        goal: '把字母拖到对应位置',
        reward: '放对会吸附到槽位',
      },
      {
        id: 'celebrate',
        label: '读一遍',
        mechanic: 'chant',
        duration: '8s',
        goal: '拼好后自动再播一遍',
        reward: '亮起彩色进度条',
      },
    ],
  },
};
