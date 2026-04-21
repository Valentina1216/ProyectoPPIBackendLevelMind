import { getConnection, sql } from '../config/db.js';

export const CrearSala = async ({ Nombre, Codigo }) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('Nombre', sql.NVarChar(100), Nombre)
    .input('Codigo', sql.NVarChar(50),  Codigo)
    .query(`
      INSERT INTO Salas (Nombre, Codigo)
      OUTPUT INSERTED.*
      VALUES (@Nombre, @Codigo)
    `);
  return result.recordset[0];
};

export const ObtenerSalas = async () => {
  const pool = await getConnection();
  const result = await pool.request()
    .query('SELECT * FROM Salas WHERE Activa = 1');
  return result.recordset;
};

export const ObtenerSalaPorCodigo = async (Codigo) => {
  const pool = await getConnection();
  const result = await pool.request()
    .input('Codigo', sql.NVarChar(50), Codigo)
    .query('SELECT * FROM Salas WHERE Codigo = @Codigo AND Activa = 1');
  return result.recordset[0];
};
