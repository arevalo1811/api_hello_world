import 'dotenv/config';
import app from '../app.js';
//import { dbPing } from './core/db/mysql.js';

const PORT = process.env.PORT || 3000;

(async () => {
  //await dbPing(); // verifica conexión
  app.listen(PORT, () => {
    console.log(`API escuchando en http://localhost:${PORT}`);
  });
})();
