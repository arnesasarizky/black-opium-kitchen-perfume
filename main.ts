import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Black Opium-inspired kitchen perfume, ~30 ml EDP (15.8% scent)
Weigh on a 0.1 g kitchen scale into a small glass beaker:
1.0 g vanilla absolute
0.8 g coffee absolute (or coffee CO2 extract)
0.6 g cedarwood essential oil
0.5 g patchouli essential oil
0.4 g jasmine absolute
0.3 g orange blossom absolute (or neroli oil)
0.3 g ethyl 2-methylbutyrate, 10% in ethanol (pear note)
0.2 g pink pepper essential oil
21.9 g perfumer's alcohol (190-proof ethanol)
Mix base first: stir vanilla, coffee, patchouli and cedar until smooth, add jasmine and orange blossom, then pear and pink pepper last. Pour in the alcohol slowly, stir 2 minutes, and funnel into a dark glass spray bottle and label it with the date. Macerate 3 weeks in a cool, dark cupboard, shaking gently daily the first week; it deepens as it cures. Patch test first: one spray on the inner elbow, wait 24 hours, and do not use if red or itchy. Flammable: keep from flame, eyes and children; do not drink; stop if irritation occurs.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
