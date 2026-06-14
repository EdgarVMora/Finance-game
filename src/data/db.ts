import * as SQLite from "expo-sqlite";
import costosSeed from "../content/costos.json"; // única fuente de datos del catálogo

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync("costos.db");
  }
  return dbPromise;
}

// 1) Crea las tablas si no existen (idempotente). Debe coincidir con schema.sql.
export async function initSchema() {
  const db = await getDb();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS costos (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      categoria     TEXT NOT NULL,
      concepto      TEXT NOT NULL,
      monto_min     REAL,
      monto_tipico  REAL NOT NULL,
      monto_max     REAL,
      unidad        TEXT NOT NULL DEFAULT 'mes',
      ciudad        TEXT NOT NULL DEFAULT 'capital',
      fuente        TEXT,
      fecha_dato    TEXT NOT NULL DEFAULT (date('now')),
      notas         TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_costos_categoria ON costos(categoria);
    CREATE INDEX IF NOT EXISTS idx_costos_ciudad    ON costos(ciudad);
  `);
}

// 2) Inserta los datos semilla SOLO si la tabla está vacía, desde costos.json.
//    Sin arreglos hardcodeados: una sola fuente de verdad.
export async function seedIfEmpty() {
  const db = await getDb();
  const row = await db.getFirstAsync<{ n: number }>(
    "SELECT COUNT(*) AS n FROM costos",
  );
  if (row && row.n > 0) return; // ya sembrado

  await db.withTransactionAsync(async () => {
    for (const c of costosSeed as any[]) {
      await db.runAsync(
        `INSERT INTO costos
           (categoria, concepto, monto_min, monto_tipico, monto_max, unidad, ciudad, fuente, notas)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          c.categoria,
          c.concepto,
          c.monto_min ?? null,
          c.monto_tipico,
          c.monto_max ?? null,
          c.unidad ?? "mes",
          c.ciudad ?? "capital",
          c.fuente ?? null,
          c.notas ?? null,
        ],
      );
    }
  });
}

// 3) Consultas que usará el motor del juego ----------------------------------

export async function getCostosPorCategoria(categoria: string) {
  const db = await getDb();
  return db.getAllAsync(
    "SELECT * FROM costos WHERE categoria = ? ORDER BY monto_tipico",
    [categoria],
  );
}

export async function getCostoTipico(concepto: string) {
  const db = await getDb();
  const row = await db.getFirstAsync<{ monto_tipico: number }>(
    "SELECT monto_tipico FROM costos WHERE concepto = ? LIMIT 1",
    [concepto],
  );
  return row?.monto_tipico ?? null;
}

// Llama esto una vez al arrancar la app (p. ej. en un useEffect del root):
export async function initDatabase() {
  await initSchema();
  await seedIfEmpty();
}
