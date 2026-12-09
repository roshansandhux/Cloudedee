// how much of Greenie (the dollar) has been sliced off at a given second: 23¢ SS, +24¢ health, +14¢ interest, +13¢ defense, then crumbs.
import {T} from './kit';
export const greenCut = (sec: number) => {
  const steps: [string, number][] = [['g404', 0.23], ['f424', 0.47], ['f427', 0.61], ['f430', 0.74], ['f436', 0.86]];
  let c = 0; for (const [id, v] of steps) if (sec >= T(id)) c = v; return c;
};
