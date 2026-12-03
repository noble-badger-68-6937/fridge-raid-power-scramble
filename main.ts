// Fridge Raid Breakfast — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one complete recipe to /output/entry.txt: a 10-minute,
// high-protein breakfast a student can cook from a basic fridge,
// in one pan on one hob. The text is fixed and deterministic —
// the same bytes on every run.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `ONE-PAN FRIDGE-RAID POWER SCRAMBLE
The 10-minute breakfast that eats like a diner brunch.

Serves 1 · 10 minutes · ~34 g protein

YOU NEED
- 2 eggs
- 40 g rolled oats (a small handful)
- 100 g Greek yogurt (about 5 spoonfuls)
- 30 g grated cheese, any kind
- 80 g frozen spinach or peas (a big handful)
- 1 slice of bread
- 1 tsp oil or butter, salt, pepper, chilli flakes

METHOD
1. Toast the bread in a dry pan over medium heat, then set it aside.
2. Heat the oil in the same pan. Tip in the frozen veg and cook 2 minutes until soft.
3. Meanwhile whisk the eggs with the oats, half the yogurt and a pinch of salt.
4. Pour the egg mix into the pan, scatter the cheese over, and stir slowly for 2-3 minutes until just set and creamy — take it off the heat while it still looks slightly wet.
5. Spoon the rest of the yogurt on top, season with pepper and chilli flakes, and eat with the toast.

Protein: ~34 g per serving — eggs 12 g, yogurt 10 g, cheese 7 g, oats 5 g.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
process.stdout.write(ENTRY + '\n');
