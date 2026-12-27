// "What If Dinosaurs Came Back Tomorrow?" : 1920x1080.
import {cast,sets,props} from '/project/look.js';
import {caption,glim} from '/project/base.js';
import {inserts2} from '/project/flat.js';
import {build} from '/project/kit.js';
import s1 from '/project/s1.js';
import s2 from '/project/s2.js';
import s3 from '/project/s3.js';
export default function(vo){return{title:'What If Dinosaurs Came Back Tomorrow?',dur:vo.dur,lines:vo.lines,shots:build(vo,{...s1,...s2,...s3}),inserts:inserts2,overlays:{caption,glim},cast,sets,props};}
