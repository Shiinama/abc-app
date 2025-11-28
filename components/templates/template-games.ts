import type React from 'react';

import type { TemplateGameProps } from './games/common';
import LetterDropGame from './games/letter-drop-game';
import PicturePickGame from './games/picture-pick-game';
import SentenceChantGame from './games/sentence-chant-game';
import SoundChaseGame from './games/sound-chase-game';
import SpellingBlocksGame from './games/spelling-blocks-game';
import WordMagicGame from './games/word-magic-game';

export const templateGameMap: Record<string, React.ComponentType<TemplateGameProps>> = {
  // 认识新单词 · 跟读+音效
  'word-magic': WordMagicGame,
  // 听音找图 · 热身
  'sound-chase': SoundChaseGame,
  // 看图选词 · 配对
  'picture-pick': PicturePickGame,
  // 拼一拼 · 积木拖动
  'spelling-blocks': SpellingBlocksGame,
  // 一句跟读 · 声波
  'sentence-chant': SentenceChantGame,
  // 手眼互动 · 拖拽字母
  'letter-drop': LetterDropGame,
};
