import { createContext, useContext } from 'react';

export const palettes = {
  light: {
    background: '#f4f6f1', surface: '#fff', text: '#1d2923', muted: '#4d5c52',
    border: '#d6dfd4', primary: '#245d42', primaryText: '#fff',
    accent: '#d7f5a7', notice: '#fff4da', noticeText: '#5a4115',
  },
  dark: {
    background: '#151f1b', surface: '#203029', text: '#f0f5ed', muted: '#c0cec3',
    border: '#415248', primary: '#a9e0ae', primaryText: '#14271a',
    accent: '#d7f5a7', notice: '#392f1d', noticeText: '#ffe1a3',
  },
};

export const Theme = createContext(palettes.light);
export const useTheme = () => useContext(Theme);
