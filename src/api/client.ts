import axios from 'axios';

const BASE_URL = 'https://api.monochrome.tf/rest';

export const DEFAULT_PARAMS = {
  u: 'hifi',
  p: 'local',
  v: '1.16.1',
  c: 'obsidian-music',
  f: 'json',
};

export const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const getParams = (extra: Record<string, any> = {}) => ({
  ...DEFAULT_PARAMS,
  ...extra,
});

export const unwrap = (data: any, key: string) =>
  data?.['subsonic-response']?.[key];

export const buildCoverArtUrl = (id: string, size: number = 500) => {
  const params = new URLSearchParams({
    ...DEFAULT_PARAMS,
    id,
    size: size.toString(),
  });
  return `${BASE_URL}/getCoverArt?${params.toString()}`;
};

export const buildStreamUrl = (id: string) => {
  const params = new URLSearchParams({
    ...DEFAULT_PARAMS,
    id,
    maxBitRate: '0',
  });
  return `${BASE_URL}/stream?${params.toString()}`;
};
