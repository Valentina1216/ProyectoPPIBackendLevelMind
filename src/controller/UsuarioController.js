import { RegistrarUsuario, LoginUsuario, ObtenerRanking } from '../model/UsuarioModel.js';
import jwt from 'jsonwebtoken';

export const registrar = async (req, res) => {
  try {
    await RegistrarUsuario(req.body);
    res.status(201).json({ success: true, message: 'Usuario registrado correctamente' });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const login = async (req, res) => {
  try {
    const usuario = await LoginUsuario(req.body);
    if (!usuario) return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    const token = jwt.sign(
      { id: usuario.IdUsuario, rol: usuario.Rol },
      process.env.JWT_SECRET || 'levelmind_secret',
      { expiresIn: '8h' }
    );
    res.status(200).json({ success: true, token, usuario: { id: usuario.IdUsuario, nombre: usuario.Nombre, rol: usuario.Rol, nivel: usuario.Nivel, puntos: usuario.Puntos } });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

export const ranking = async (req, res) => {
  try {
    const data = await ObtenerRanking();
    res.status(200).json({ success: true, data });
  } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};
