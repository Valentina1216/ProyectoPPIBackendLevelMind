import { getConnection, sql } from '../config/db.js';

export const RegistrarProgreso = async ({ IdUsuario, IdEjercicio, Completado }) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('IdUsuario',   sql.Int, IdUsuario)
    .input('IdEjercicio', sql.Int, IdEjercicio)
    .input('Completado',  sql.Bit, Completado ? 1 : 0)
    .query(`
      INSERT INTO Progreso (IdUsuario, IdEjercicio, Completado)
      OUTPUT INSERTED.*
      VALUES (@IdUsuario, @IdEjercicio, @Completado)
    `);
  return result.recordset[0];
};

export const ObtenerProgresoPorUsuario = async (IdUsuario) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('IdUsuario', sql.Int, IdUsuario)
    .query(`
      SELECT p.*, e.Titulo, e.NivelDificultad, e.Puntos
      FROM Progreso p
      JOIN Ejercicios e ON p.IdEjercicio = e.IdEjercicio
      WHERE p.IdUsuario = @IdUsuario
      ORDER BY p.Fecha DESC
    `);
  return result.recordset;
};
