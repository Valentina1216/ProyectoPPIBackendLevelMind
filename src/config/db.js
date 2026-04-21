import sql from 'mssql';

// dotenv ya fue cargado en index.js
const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

let pool;

export const getConnection = async () => {
  if (!pool) {
    pool = await sql.connect(dbConfig);
    console.log('✅ Conectado a SQL Server — BD:', process.env.DB_DATABASE);
  }
  return pool;
};

export { sql };
