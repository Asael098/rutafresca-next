import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Rol } from './entities/rol.entity';
import { Usuario } from './entities/usuario.entity';
import { TipoProducto } from './entities/tipo-producto.entity';
import { Productor } from './entities/productor.entity';
import { Producto } from './entities/producto.entity';

const tnsAdmin = process.env.TNS_ADMIN;
const walletPassword = process.env.WALLET_PASSWORD;

export const dataSource = new DataSource({
  type: 'oracle',
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectString: process.env.DB_CONNECT_STRING,
  entities: [Rol, Usuario, TipoProducto, Productor, Producto],
  synchronize: false, // Siempre false: las tablas ya existen en Oracle
  logging: process.env.NODE_ENV !== 'production',
  ...(tnsAdmin
    ? {
        extra: {
          configDir: tnsAdmin,
          walletLocation: tnsAdmin,
          ...(walletPassword ? { walletPassword } : {}),
        },
      }
    : {}),
});

// Cache global para evitar múltiples conexiones en recargas HMR de Next.js en desarrollo
const globalForDataSource = globalThis as unknown as {
  oracleDataSource?: DataSource;
  oracleInitPromise?: Promise<DataSource>;
};

export async function getDataSource(): Promise<DataSource> {
  const ds = globalForDataSource.oracleDataSource ?? dataSource;

  if (ds.isInitialized) {
    return ds;
  }

  if (!globalForDataSource.oracleInitPromise) {
    globalForDataSource.oracleInitPromise = ds
      .initialize()
      .then((initialized) => {
        globalForDataSource.oracleDataSource = initialized;
        return initialized;
      })
      .catch((error) => {
        globalForDataSource.oracleInitPromise = undefined;
        throw error;
      });
  }

  return globalForDataSource.oracleInitPromise;
}
