export type Element = "C" | "O" | "H";
export type Vec = [number, number, number];

export interface HeavyAtom {
  el: "C" | "O";
  /** индекс атома, к которому присоединён (корень: -1) */
  parent: number;
  /** одно из четырёх тетраэдрических направлений */
  dir: number;
}

export interface Atom3D {
  el: Element;
  pos: Vec;
}

export interface Molecule {
  atoms: Atom3D[];
  bonds: [number, number][];
  radius: number;
}

const S = 1 / Math.sqrt(3);
const TETRA: Vec[] = [
  [S, S, S],
  [S, -S, -S],
  [-S, S, -S],
  [-S, -S, S],
];

const LENGTH: Record<string, number> = { CC: 1.54, CO: 1.43, OC: 1.43, CH: 1.09, OH: 0.96 };

/**
 * Строит молекулу с тетраэдрическими углами в заторможенной конформации.
 */
export function buildMolecule(heavy: HeavyAtom[]): Molecule {
  const atoms: Atom3D[] = [];
  const bonds: [number, number][] = [];
  const parity: number[] = [];
  const used: Set<number>[] = [];

  const step = (from: Vec, sign: number, dir: number, len: number): Vec => {
    const v = TETRA[dir];
    return [from[0] + v[0] * sign * len, from[1] + v[1] * sign * len, from[2] + v[2] * sign * len];
  };

  heavy.forEach((a, i) => {
    if (a.parent < 0) {
      atoms.push({ el: a.el, pos: [0, 0, 0] });
      parity.push(1);
      used.push(new Set());
      return;
    }
    const p = a.parent;
    atoms.push({
      el: a.el,
      pos: step(atoms[p].pos, parity[p], a.dir, LENGTH[atoms[p].el + a.el]),
    });
    parity.push(-parity[p]);
    used.push(new Set([a.dir]));
    used[p].add(a.dir);
    bonds.push([p, i]);
  });

  heavy.forEach((a, i) => {
    const need = (a.el === "C" ? 4 : 2) - used[i].size;
    const free = [0, 1, 2, 3].filter((d) => !used[i].has(d)).slice(0, need);
    for (const d of free) {
      atoms.push({ el: "H", pos: step(atoms[i].pos, parity[i], d, LENGTH[a.el + "H"]) });
      bonds.push([i, atoms.length - 1]);
    }
  });

  const c: Vec = [0, 0, 0];
  for (const a of atoms) for (let k = 0; k < 3; k++) c[k] += a.pos[k] / atoms.length;
  let radius = 0;
  for (const a of atoms) {
    for (let k = 0; k < 3; k++) a.pos[k] -= c[k];
    radius = Math.max(radius, Math.hypot(...a.pos));
  }
  return { atoms, bonds, radius };
}

/** Строит 3D-модель линейного первичного спирта CₙH₂ₙ₊₁OH для любого n >= 1. */
export function buildLinearAlcohol(n: number): Molecule {
  const heavy: HeavyAtom[] = [{ el: "C", parent: -1, dir: 0 }];
  for (let i = 1; i < n; i++) {
    heavy.push({ el: "C", parent: i - 1, dir: i % 2 === 1 ? 0 : 1 });
  }
  heavy.push({ el: "O", parent: n - 1, dir: n % 2 === 1 ? 0 : 1 });
  return buildMolecule(heavy);
}

const C = (parent: number, dir: number): HeavyAtom => ({ el: "C", parent, dir });
const O = (parent: number, dir: number): HeavyAtom => ({ el: "O", parent, dir });

export const MOLECULES = {
  methanol: buildLinearAlcohol(1),
  ethanol: buildLinearAlcohol(2),
  propanol1: buildLinearAlcohol(3),
  butan1ol: buildLinearAlcohol(4),
  butan2ol: buildMolecule([C(-1, 0), C(0, 0), C(1, 1), C(2, 0), O(1, 2)]),
  isobutanol: buildMolecule([C(-1, 0), C(0, 0), C(1, 2), C(1, 1), O(3, 0)]),
  tertbutanol: buildMolecule([C(-1, 0), C(0, 0), C(1, 1), C(1, 2), O(1, 3)]),
  glycol: buildMolecule([O(-1, 0), C(0, 0), C(1, 1), O(2, 0)]),
  glycerin: buildMolecule([C(-1, 0), O(0, 1), C(0, 0), O(2, 2), C(2, 1), O(4, 0)]),
  methyl3butan1ol: buildMolecule([C(-1, 0), C(0, 0), C(1, 1), C(2, 0), O(3, 1), C(1, 2)]),
  methyl2butan2ol: buildMolecule([C(-1, 0), C(0, 0), C(1, 1), C(2, 0), C(2, 2), O(2, 3)]),
};
