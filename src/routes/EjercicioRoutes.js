import { Router } from 'express';
import { crearEjercicio, obtenerEjercicios, obtenerEjercicioPorId, actualizarEjercicio, eliminarEjercicio } from '../controller/EjercicioController.js';
const router = Router();
router.get('/',      obtenerEjercicios);
router.get('/:id',   obtenerEjercicioPorId);
router.post('/',     crearEjercicio);
router.put('/:id',   actualizarEjercicio);
router.delete('/:id',eliminarEjercicio);
export default router;
