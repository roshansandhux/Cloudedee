// Every episode must be listed here (composition props are JSON, so we pass ids, not components).
import type {EpisodeDef} from '../engine/episode';
import {ep00} from './ep00';
import {ep01} from './ep01';
import {fin01} from './fin01';
import {fin02} from './fin02';
import {fin03} from './fin03';
import {fin03s1} from './fin03s1';
import {fin03s2} from './fin03s2';
import {fin04} from './fin04';
import {fin04s1} from './fin04s1';
import {fin04s2} from './fin04s2';
import {fin05s1} from './fin05s1';
import {fin05s2} from './fin05s2';
import {fin05} from './fin05';
import {fin06} from './fin06';
import {fin06s1} from './fin06s1';
import {fin06s2} from './fin06s2';
import {fin07} from './fin07';
import {fin07s1} from './fin07s1';
import {fin07s2} from './fin07s2';
import {fin08} from './fin08';
import {fin08s1} from './fin08s1';
import {fin08s2} from './fin08s2';

export const EPISODES: EpisodeDef[] = [ep00, ep01, fin01, fin02, fin03, fin03s1, fin03s2, fin04, fin04s1, fin04s2, fin05, fin05s1, fin05s2, fin06, fin06s1, fin06s2, fin07, fin07s1, fin07s2, fin08, fin08s1, fin08s2];

export const getEpisode = (id: string) => {
  const ep = EPISODES.find((e) => e.id === id);
  if (!ep) throw new Error(`Episode ${id} is not in src/episodes/registry.ts`);
  return ep;
};
