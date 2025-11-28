/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4'
const tintColorDark = '#fff'

export const palette = {
  night: '#0B0F2B',
  deep: '#11173D',
  neon: '#7CF2C4',
  gold: '#FFC857',
  coral: '#FF7B9C',
  sky: '#71D8FF',
  ocean: '#8ED3FF',
  bubble: '#B7E8FF',
  melon: '#FFB8B1',
  lime: '#9EF0A0',
  peach: '#FFD8A8',
  violet: '#C4B4FF',
  text: '#F8FAFF',
  muted: 'rgba(248,250,255,0.75)',
  frostLight: 'rgba(248,250,255,0.06)',
  frost: 'rgba(248,250,255,0.08)',
  frostBold: 'rgba(248,250,255,0.12)',
  frostPop: 'rgba(248,250,255,0.18)',
  frostSolid: 'rgba(248,250,255,0.92)',
  nightTint: 'rgba(11,15,43,0.12)',
  nightShade: 'rgba(11,15,43,0.28)',
}

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
}

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
