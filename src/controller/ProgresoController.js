import { RegistrarProgreso, ObtenerProgresoPorUsuario } from '../model/ProgresoModel.js';

export const registrarProgreso = async (req, res) => {
  try {
    const data = await RegistrarProgreso(req.body);
    res.status(201).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const obtenerProgreso = async (req, res) => {
  try {
    const data = await ObtenerProgresoPorUsuario(req.params.idUsuario);
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
