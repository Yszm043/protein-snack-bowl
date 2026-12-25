// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const line = 'Cottage cheese cheesecake bowl: 1 cup cottage cheese, 1/2 cup frozen berries, 1 tbsp honey, 1/4 tsp vanilla, a pinch of cinnamon. 26g protein, 5 minutes, tastes like cheesecake.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');