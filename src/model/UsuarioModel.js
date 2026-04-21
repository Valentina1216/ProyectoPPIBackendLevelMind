import { getConnection, sql } from '../config/db.js';
import bcrypt from 'bcrypt';

export const RegistrarUsuario = async ({ Nombre, Correo, Contraseña }) => {
  const hash = await bcrypt.hash(Contraseña, 10);
  const pool = await getConnection();
  await pool.request()
    .input('Nombre',     sql.NVarChar(100), Nombre)
    .input('Correo',     sql.NVarChar(100), Correo)
    .input('Contraseña', sql.NVarChar(255), hash)
    .execute('sp_RegistrarUsuario');
};

export const LoginUsuario = async ({ Correo, Contraseña }) => {
  const pool = await getConnection();
  // Traemos el usuario por correo para comparar hash con bcrypt
  const result = await pool.request()
    .input('Correo', sql.NVarChar(100), Correo)
    .query('SELECT * FROM Usuarios WHERE Correo = @Correo');
  const usuario = result.recordset[0];
  if (!usuario) return null;
  const valido = await bcrypt.compare(Contraseña, usuario.Contraseña);
  return valido ? usuario : null;
};

export const ObtenerRanking = async () => {
  const pool = await getConnection();
  const result = await pool.request().execute('sp_Ranking');
  return result.recordset;
};
