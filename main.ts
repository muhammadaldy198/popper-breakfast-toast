import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Midnight Popper Breakfast Toast — 1 slice sourdough; 1 slice bacon, 1 egg, 2 tbsp grated sharp cheddar, 1 jalapeño sliced. Fry bacon crisp; fry egg in its fat until edges lace and yolk stays jammy; crisp jalapeño rings 30 seconds in same pan. Pile egg on toast, bury under cheddar to melt, crown with bacon crumbles and jalapeño. Smoke, molten cheese, runny yolk, green heat — a jalapeño popper that ate breakfast.";

// One slice, four pantry ingredients, gate limit 600 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
