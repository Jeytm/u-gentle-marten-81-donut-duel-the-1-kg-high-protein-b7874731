import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `1-KG HIGH-PROTEIN DONUTS (about 24)

DOUGH: 1 kg high-protein flour, 11 g instant yeast, 120 g caster sugar, 15 g salt, 4 eggs (~200 g), 480 ml milk warmed to 38C, 100 g soft butter, 2 tsp vanilla.

1. Mix flour, yeast, sugar. Add milk, eggs, vanilla; mix to a shaggy dough. Rest 15 min.
2. Knead 10 min, then knead in butter, 5 min more, until windowpane.
3. Proof 60-90 min at 26-28C until doubled.
4. Roll 1.5 cm thick; cut 8 cm rings, 3 cm hole. Rest 15 min, proof 30-45 min until puffy.
5. Fry at 175-180C, 60-90 s a side, until deep golden. Drain on a rack.

TOPPINGS
A) Vanilla glaze: 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts.
B) Cinnamon sugar: toss warm donuts in 100 g sugar + 2 tsp cinnamon.

TIPS
1. Oil at 175-180C, fry 3-4 at a time; cool oil = greasy, hot oil = raw centres.
2. Poke test: dent springs back slowly = ready; stays = over-proofed.
3. Glaze warm, cool on a rack, store airtight; reheat 10 s to soften.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
