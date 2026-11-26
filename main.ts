// Ensure output string is exactly 116 characters with no trailing newline.
import * as fs from 'fs';
import * as path from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = path.join(outputDir, 'entry.txt');

fs.mkdirSync(outputDir, { recursive: true });

// The humor stems from taking modern corporate over-scheduling to a ridiculous extreme where an individual's calendar becomes an autonomous tyrant. By rejecting a self-booked lunch due to a scheduling conflict, the person becomes a victim of their own imagined productivity obsession.
const entry = 'My calendar is so full I booked a meeting with myself just to eat lunch, then declined it for a scheduling conflict.';

fs.writeFileSync(filePath, entry, 'utf8');
