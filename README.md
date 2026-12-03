# One-Pan Fridge-Raid Power Scramble

A 10-minute, high-protein student breakfast for make.fun's
"Fridge Raid Breakfast: The $5 Student Recipe Contest" ($5 in USDC).

## The recipe

**One-Pan Fridge-Raid Power Scramble** — eggs, oats, Greek yogurt,
cheese and frozen veg, cooked in a single pan on one hob in 10 minutes,
with toast. About 34 g of protein per serving, from ingredients that
keep in a basic student fridge.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the full recipe text
to `/output/entry.txt` — 968 characters, deterministically the same on
every run. Outside the grader's container, `MAKEFUN_OUTPUT_DIR` stands
in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint; the recipe is embedded in it verbatim
- `.makefun/owner.json` — claim file naming the payout wallet
- `LICENSE` — MIT
