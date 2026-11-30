export type Palette = {
  bg: string; card: string; cardAlt: string; text: string; sub: string; border: string;
  primary: string; primarySoft: string; good: string; goodSoft: string; again: string; againSoft: string;
  gradient: [string, string]; shadow: string;
  paper: string; paperLine: string; paperMargin: string; paperText: string; // defter teması
};

export const light: Palette = {
  bg: '#F6F5FB', card: '#FFFFFF', cardAlt: '#F0EEF8', text: '#1B1838', sub: '#6B6889', border: '#E7E4F2',
  primary: '#6C4CF1', primarySoft: '#ECE8FF', good: '#1FA774', goodSoft: '#DDF5EA', again: '#E8833A', againSoft: '#FDEBDD',
  gradient: ['#7B5CFF', '#4F8BFF'], shadow: 'rgba(60,40,140,0.12)',
  paper: '#FBF7EC', paperLine: '#E4D9C2', paperMargin: '#E7A6A0', paperText: '#2E2A22',
};

export const dark: Palette = {
  bg: '#0F0E1A', card: '#1B1A2B', cardAlt: '#24223A', text: '#F2F0FF', sub: '#A19DC0', border: '#2C2A40',
  primary: '#937BFF', primarySoft: '#2A2546', good: '#34C98E', goodSoft: '#173A2E', again: '#F5A65B', againSoft: '#3D2A1A',
  gradient: ['#5B3FE0', '#2F63D6'], shadow: 'rgba(0,0,0,0.5)',
  paper: '#201E2E', paperLine: '#34314A', paperMargin: '#7E5A68', paperText: '#ECE9FA',
};

export const LEVEL_COLORS: Record<string, string> = {
  A1: '#22B07D', A2: '#2E9BEA', B1: '#8B5CF6', B2: '#E5537A',
};
