// Kedvenc járatok: a vonal rövid neve (pl. "14", "8Y") alapján tároljuk, így menetrendfrissítés után is megmaradnak.
import { settings } from './data.js';

const list = () => { const v = settings.get().favRoutes; return Array.isArray(v) ? v : []; };

export const favs = {
  list,
  any: () => list().length > 0,
  has: short => list().includes(short),
  /** Átkapcsolja; true, ha most lett kedvenc. */
  toggle(short) {
    const l = list();
    const on = !l.includes(short);
    settings.set({ favRoutes: on ? [...l, short] : l.filter(x => x !== short) });
    return on;
  },
};
