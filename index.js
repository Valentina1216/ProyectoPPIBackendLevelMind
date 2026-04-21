import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env') });

if (!process.env.DB_SERVER) {
  console.error('❌ No se cargaron las variables de entorno. Verifica que .env exista en la raíz.');
  process.exit(1);
}

import('./src/server.js');
