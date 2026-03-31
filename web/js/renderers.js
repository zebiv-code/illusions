// Renderer registry — imports from per-category modules
import { register as geometric } from './renderers/geometric.js';
import { register as motion } from './renderers/motion.js';
import { register as color } from './renderers/color.js';
import { register as ambiguous } from './renderers/ambiguous.js';
import { register as impossible } from './renderers/impossible.js';
import { register as size } from './renderers/size.js';
import { register as afterimage } from './renderers/afterimage.js';
import { register as peripheral } from './renderers/peripheral.js';

export const renderers = {};

geometric(renderers);
motion(renderers);
color(renderers);
ambiguous(renderers);
impossible(renderers);
size(renderers);
afterimage(renderers);
peripheral(renderers);
