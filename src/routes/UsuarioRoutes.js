import { Router } from 'express';
import { registrar, login, ranking } from '../controller/UsuarioController.js';
const router = Router();
router.post('/registro', registrar);
router.post('/login',    login);
router.get('/ranking',   ranking);
export default router;
