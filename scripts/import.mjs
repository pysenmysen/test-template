// Brings in a GrebFig export: npm run import [path to zip]   (default: ~/Downloads/grebfig-export.zip)
// Clears design/components first, so a Spec deleted in Figma doesn't stay behind, then unzips over the project.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const zip = process.argv[2] || join(homedir(), 'Downloads', 'grebfig-export.zip');
if (!existsSync(zip)) {
  console.error(`No export at ${zip}. In Figma: GrebFig › Foundations › Export › Download all, or pass the zip's path.`);
  process.exit(1);
}
rmSync(join(root, 'design', 'components'), { recursive: true, force: true });
// shortcut: uses the system's unzip (macOS, Linux, Git Bash on Windows); a zip library if that's ever missing
execFileSync('unzip', ['-o', '-q', zip, '-d', root], { stdio: 'inherit' });

const specs = JSON.parse(readFileSync(join(root, 'design', 'specs.json'), 'utf8'));
const SUPPORTED = 2; // the export format this project reads (design/CONTRACT.md)
console.log(`Imported the export from GrebFig ${specs.grebfig}, ${specs.exported}.`);
if (specs.export !== SUPPORTED) console.warn(`This export is format ${specs.export}; this project reads format ${SUPPORTED}. Update the starter or GrebFig so they match.`);
for (const w of specs.warnings || []) console.warn(`Fix in Figma: ${w}`);
try {
  const changed = execFileSync('git', ['status', '--short', '--', 'src/theme.css', 'design', 'src/assets'], { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  console.log(changed ? `Changed:\n${changed}` : 'Nothing changed since the last commit.');
} catch { /* not a git repo yet */ }
