import { getConnection, sql } from '../config/db.js';

export const CrearEjercicio = async ({ Titulo, Descripcion, NivelDificultad, Puntos }) => {
  const pool = await getConnection();
  await pool.request()
    .input('Titulo',          sql.NVarChar(100), Titulo)
    .input('Descripcion',     sql.NVarChar(255), Descripcion)
    .input('Nivel',           sql.NVarChar(50),  NivelDificultad)
    .input('Puntos',          sql.Int,           Puntos)
    .execute('sp_CrearEjercicio');
};

export const ObtenerEjercicios = async () => {
  const pool = await getConnection();
  const result = await pool.request()
    .query('SELECT * FROM Ejercicios ORDER BY IdEjercicio DESC');
  return result.recordset;
};

export const ObtenerEjercicioPorId = async (id) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('IdEjercicio', sql.Int, id)
    .query('SELECT * FROM Ejercicios WHERE IdEjercicio = @IdEjercicio');
  return result.recordset[0];
};

export const ActualizarEjercicio = async (id, { Titulo, Descripcion, NivelDificultad, Puntos }) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('IdEjercicio',     sql.Int,           id)
    .input('Titulo',          sql.NVarChar(100), Titulo)
    .input('Descripcion',     sql.NVarChar(255), Descripcion)
    .input('NivelDificultad', sql.NVarChar(50),  NivelDificultad)
    .input('Puntos',          sql.Int,           Puntos)
    .query(`
      UPDATE Ejercicios
      SET Titulo=@Titulo, Descripcion=@Descripcion,
          NivelDificultad=@NivelDificultad, Puntos=@Puntos
      OUTPUT INSERTED.*
      WHERE IdEjercicio=@IdEjercicio
    `);
  return result.recordset[0];
};

export const EliminarEjercicio = async (id) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('IdEjercicio', sql.Int, id)
    .query('DELETE FROM Ejercicios OUTPUT DELETED.IdEjercicio WHERE IdEjercicio=@IdEjercicio');
  return result.recordset[0];
};
