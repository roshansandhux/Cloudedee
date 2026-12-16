import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

let loaded = false;
export function ensureFonts() {
  if (loaded) return;
  loaded = true;
  for (const weight of ['500', '600', '700']) {
    loadFont({family: 'Fredoka', url: staticFile(`fonts/fredoka-latin-${weight}-normal.woff2`), weight}).catch((e) => console.error(e));
  }
  // Finn Sticks (horror): Bebas Neue titles, Inter subtitles/bubbles
  loadFont({family: 'Bebas Neue', url: staticFile('fonts/bebas-neue-latin-400-normal.woff2'), weight: '400'}).catch((e) => console.error(e));
  // Finn Sticks silent-film text (fs07+): Comic Neue (OFL, via @fontsource)
  for (const weight of ['400', '700']) {
    loadFont({family: 'Comic Neue', url: staticFile(`fonts/comic-neue-latin-${weight}-normal.woff2`), weight}).catch((e) => console.error(e));
  }
  for (const weight of ['500', '600', '800']) {
    loadFont({family: 'Inter', url: staticFile(`fonts/inter-latin-${weight}-normal.woff2`), weight}).catch((e) => console.error(e));
  }
}
