/* Loads the single shared .env file at the project root (main_dir/.env).
   Import this first in any server entry point or script. */
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const serverDir = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(serverDir, '..', '.env') });

export { serverDir };
