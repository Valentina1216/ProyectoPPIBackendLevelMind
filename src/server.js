import express from 'express';
import cors from 'cors';
import { getConnection } from './config/db.js';
import ejercicioRoutes from './routes/EjercicioRoutes.js';
import usuarioRoutes   from './routes/UsuarioRoutes.js';
import progresoRoutes  from './routes/ProgresoRoutes.js';
import salaRoutes      from './routes/SalaRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/ejercicios', ejercicioRoutes);
app.use('/api/usuarios',   usuarioRoutes);
app.use('/api/progreso',   progresoRoutes);
app.use('/api/salas',      salaRoutes);

app.get('/', (req, res) => res.json({ message: '🚀 API LevelMind activa' }));

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await getConnection();
    app.listen(PORT, () => console.log(`🌐 Servidor en http://localhost:${PORT}`));
  } catch (error) {
    console.error('❌ Error al conectar con la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();
