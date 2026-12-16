// Every episode must be listed here (composition props are JSON, so we pass ids, not components).
import type {EpisodeDef} from '../engine/episode';
import {ep00} from './ep00';
import {ep01} from './ep01';
import {fs01} from './fs01';
import {fs02} from './fs02';
import {fs03} from './fs03';
import {fs04} from './fs04';
import {fs05} from './fs05';
import {fs06} from './fs06';
import {fs07} from './fs07';
import {fs08} from './fs08';
import {fs09} from './fs09';
import {fs10} from './fs10';
import {fs11} from './fs11';

export const EPISODES: EpisodeDef[] = [ep00, ep01, fs01, fs02, fs03, fs04, fs05, fs06, fs07, fs08, fs09, fs10, fs11];

export const getEpisode = (id: string) => {
  const ep = EPISODES.find((e) => e.id === id);
  if (!ep) throw new Error(`Episode ${id} is not in src/episodes/registry.ts`);
  return ep;
};
