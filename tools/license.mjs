/* ============================================================
   Réseau Pro — générateur de clés d'activation Pack Examen
   ------------------------------------------------------------
   Usage :  node tools/license.mjs [nombre_de_nouvelles_cles]

   - Ajoute de nouvelles clés aux clés déjà existantes.
   - Écrit les empreintes SHA-256 publiques dans js/premium-keys.js
   - Écrit les clés en clair dans tools/licences.local.txt (ignoré par git)

   Ne publiez JAMAIS tools/licences.local.txt.
   ============================================================ */
import { randomBytes, createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const keysFile = path.join(root, 'tools', 'licences.local.txt');
const hashesFile = path.join(root, 'js', 'premium-keys.js');

const count = Math.max(1, parseInt(process.argv[2] || '50', 10) || 50);
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sans I, O, 0, 1

function canonical(raw) {
  const clean = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = clean.match(/^RP([A-Z0-9]{12})$/);
  if (!m) return null;
  const s = m[1];
  return `RP-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}`;
}

function generateKey() {
  const bytes = randomBytes(12);
  let s = '';
  for (let i = 0; i < 12; i++) s += ALPHABET[bytes[i] % ALPHABET.length];
  return `RP-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}`;
}

function sha256(str) {
  return createHash('sha256').update(str, 'utf8').digest('hex');
}

if (fs.existsSync(hashesFile) && !fs.existsSync(keysFile)) {
  console.error('ERREUR : js/premium-keys.js existe mais tools/licences.local.txt est introuvable.');
  console.error('Restaurez le fichier de clés avant de générer de nouvelles clés (sinon les anciennes seraient invalidées).');
  process.exit(1);
}
let existing = [];
if (fs.existsSync(keysFile)) {
  existing = fs.readFileSync(keysFile, 'utf8').split(/\r?\n/).map(canonical).filter(Boolean);
}
const seen = new Set(existing);
const added = [];
while (added.length < count) {
  const k = generateKey();
  if (seen.has(k)) continue;
  seen.add(k);
  added.push(k);
}
const all = [...existing, ...added];
const hashes = all.map(sha256);

const keysOut = [
  '# Réseau Pro — clés d\'activation Pack Examen (CONFIDENTIEL, ne pas publier)',
  '# Envoyez une clé par acheteur après réception du paiement.',
  ...all,
  ''
].join('\n');
const hashesOut = `/* Généré par tools/license.mjs — empreintes SHA-256 des clés valides. */\nwindow.PREMIUM_KEY_HASHES = [\n${hashes.map((h) => `  "${h}"`).join(',\n')}\n];\n`;

fs.writeFileSync(keysFile, keysOut, 'utf8');
fs.writeFileSync(hashesFile, hashesOut, 'utf8');

console.log(`${added.length} nouvelle(s) clé(s) générée(s) — ${all.length} clé(s) valides au total.`);
console.log(`Clés en clair : ${path.relative(root, keysFile)}`);
console.log(`Empreintes publiques : ${path.relative(root, hashesFile)}`);
