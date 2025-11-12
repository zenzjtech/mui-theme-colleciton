import { ThemeOptions } from '@mui/material/styles';

export interface WindsurfTheme {
  name: string;
  id: string;
  description: string;
  category: string;
  referenceUrls: string[];
  tags: string[];
  theme: ThemeOptions;
}

export const dracula: WindsurfTheme;
export const solarizedDark: WindsurfTheme;
export const solarizedLight: WindsurfTheme;
export const nord: WindsurfTheme;
export const monokai: WindsurfTheme;
export const githubDark: WindsurfTheme;
export const oneDarkPro: WindsurfTheme;
export const nightOwl: WindsurfTheme;
export const synthwave84: WindsurfTheme;
export const ayuMirage: WindsurfTheme;
export const shadesOfPurple: WindsurfTheme;
export const gruvbox: WindsurfTheme;
export const catppuccinLatte: WindsurfTheme;
export const tokyoNightStorm: WindsurfTheme;
export const materialOceanic: WindsurfTheme;
export const atomOneDark: WindsurfTheme;

export const allThemes: {
  dracula: WindsurfTheme;
  solarizedDark: WindsurfTheme;
  solarizedLight: WindsurfTheme;
  nord: WindsurfTheme;
  monokai: WindsurfTheme;
  githubDark: WindsurfTheme;
  oneDarkPro: WindsurfTheme;
  nightOwl: WindsurfTheme;
  synthwave84: WindsurfTheme;
  ayuMirage: WindsurfTheme;
  shadesOfPurple: WindsurfTheme;
  gruvbox: WindsurfTheme;
  catppuccinLatte: WindsurfTheme;
  tokyoNightStorm: WindsurfTheme;
  materialOceanic: WindsurfTheme;
  atomOneDark: WindsurfTheme;
};
