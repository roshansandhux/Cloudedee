// Every episode must be listed here (composition props are JSON, so we pass ids, not components).
import type {EpisodeDef} from '../engine/episode';
import {ep00} from './ep00';
import {ep01} from './ep01';
import {sci01} from './sci01';
import {abc01} from './abc01';
import {ep02} from './ep02';

export const EPISODES: EpisodeDef[] = [ep00, ep01, ep02, sci01, abc01];

export const getEpisode = (id: string) => {
  const ep = EPISODES.find((e) => e.id === id);
  if (!ep) throw new Error(`Episode ${id} is not in src/episodes/registry.ts`);
  return ep;
};
