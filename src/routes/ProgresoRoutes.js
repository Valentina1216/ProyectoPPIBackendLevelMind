import { Router } from 'express';
import { registrarProgreso, obtenerProgreso } from '../controller/ProgresoController.js';
const router = Router();
router.post('/',                  registrarProgreso);
router.get('/:idUsuario',         obtenerProgreso);
export default router;
