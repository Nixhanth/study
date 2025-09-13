import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log("Dirname :", __dirname);
console.log("Filename :", __filename);
console.log("Path Parse :", path.parse(__filename));
console.log("Base File Name :", path.parse(__filename).base);