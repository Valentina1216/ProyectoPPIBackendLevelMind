import { CrearEjercicio, ObtenerEjercicios, ObtenerEjercicioPorId, ActualizarEjercicio, EliminarEjercicio } from '../model/EjercicioModel.js';

export const crearEjercicio = async (req, res) => {
  try {
    await CrearEjercicio(req.body);
    res.status(201).json({ success: true, message: 'Ejercicio creado correctamente' });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const obtenerEjercicios = async (req, res) => {
  try {
    const data = await ObtenerEjercicios();
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const obtenerEjercicioPorId = async (req, res) => {
  try {
    const data = await ObtenerEjercicioPorId(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const actualizarEjercicio = async (req, res) => {
  try {
    const data = await ActualizarEjercicio(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const eliminarEjercicio = async (req, res) => {
  try {
    const data = await EliminarEjercicio(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.status(200).json({ success: true, message: 'Ejercicio eliminado' });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
