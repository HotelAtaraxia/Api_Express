import { config } from 'dotenv';

config();

const requiredVariables = [
  'PGHOST',
  'PGPORT',
  'PGDATABASE',
  'PGUSER',
  'PGPASSWORD',
] as const;

const getRequiredVariable = (name: (typeof requiredVariables)[number]): string => {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new Error(`Falta la variable ${name} en .env.`);
  }
  return value.trim().replace(/^\uFEFF/, '');
};

export const createDatabaseUrl = (): string => {
  const missingVariables = requiredVariables.filter((name) => {
    const val = process.env[name];
    return val === undefined || val.trim() === '';
  });

  if (missingVariables.length > 0) {
    throw new Error(
      `Faltan variables de PostgreSQL en .env: ${missingVariables.join(', ')}`
    );
  }

  const rawPort = getRequiredVariable('PGPORT');
  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PGPORT debe ser un puerto entero entre 1 y 65535.');
  }

  const host = getRequiredVariable('PGHOST');
  const database = getRequiredVariable('PGDATABASE');
  const user = getRequiredVariable('PGUSER');
  const password = getRequiredVariable('PGPASSWORD');

  const connectionUrl = new URL('postgresql://localhost');
  connectionUrl.hostname = host;
  connectionUrl.port = String(port);
  connectionUrl.username = encodeURIComponent(user);
  connectionUrl.password = encodeURIComponent(password);
  connectionUrl.pathname = `/${database}`;

  const schema = process.env.PGSCHEMA?.trim() || 'public';
  connectionUrl.searchParams.set('schema', schema);

  if (process.env.PGSSLMODE?.trim()) {
    connectionUrl.searchParams.set('sslmode', process.env.PGSSLMODE.trim());
  }

  const url = connectionUrl.toString();
  process.env.DATABASE_URL = url;
  return url;
};