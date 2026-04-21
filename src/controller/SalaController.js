import { CrearSala, ObtenerSalas, ObtenerSalaPorCodigo } from '../model/SalaModel.js';

export const crearSala = async (req, res) => {
  try {
    const data = await CrearSala(req.body);
    res.status(201).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const obtenerSalas = async (req, res) => {
  try {
    const data = await ObtenerSalas();
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const obtenerSalaPorCodigo = async (req, res) => {
  try {
    const data = await ObtenerSalaPorCodigo(req.params.codigo);
    if (!data) return res.status(404).json({ success: false, message: 'Sala no encontrada' });
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
