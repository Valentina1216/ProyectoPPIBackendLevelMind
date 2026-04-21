import { Router } from 'express';
import { crearSala, obtenerSalas, obtenerSalaPorCodigo } from '../controller/SalaController.js';
const router = Router();
router.get('/',              obtenerSalas);
router.get('/:codigo',       obtenerSalaPorCodigo);
router.post('/',             crearSala);
export default router;
