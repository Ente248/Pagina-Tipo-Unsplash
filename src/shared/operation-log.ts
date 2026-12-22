// Historia H5.2 · Log de operaciones con descriptores de archivo (Unidad 3).
//
// Tu tarea: implementar un log "append-only" (solo se agrega al final) donde cada
// operación de escritura de la API (crear, editar, borrar) deja una línea JSON.
// Guárdalo en la carpeta data/ (por ejemplo data/operaciones.log): está en .gitignore y,
// dentro de Docker, es la carpeta donde la aplicación tiene permiso de escritura.
//
// Reglas de la historia:
//   1. Abre el archivo UNA vez con `open` de 'node:fs/promises' en modo 'a' (append).
//      Eso te devuelve un FileHandle: el descriptor de archivo que el sistema operativo
//      te prestó. Imprime `handle.fd` para ver su número.
//   2. Escribe cada operación con `handle.write(...)`.
//   3. Ciérralo con `handle.close()` cuando el servidor se apague (ver H6.1 en src/app/server.ts).
//      Un descriptor que no se cierra es un recurso que el sistema no recupera.
//
// En la defensa te preguntarán: ¿qué es un descriptor?, ¿por qué hay que cerrarlo?,
// ¿qué pasa si el proceso muere sin cerrarlo?

import { mkdir, open } from 'node:fs/promises';
import { dirname } from 'node:path';

export type OperationLogEntry = {
  action: string;
  entity: string;
  id?: number;
};

export type OperationLog = {
  write(entry: OperationLogEntry): Promise<void>;
  close(): Promise<void>;
};

export async function openOperationLog(filePath: string): Promise<OperationLog> {
  await mkdir(dirname(filePath), { recursive: true });

  const handle = await open(filePath, 'a');
  let closed = false;

  console.log(`[operation-log] Descriptor abierto fd=${handle.fd} para ${filePath}`);

  return {
    async write(entry: OperationLogEntry): Promise<void> {
      if (closed) {
        throw new Error('OperationLog ya fue cerrado');
      }

      const record = {
        timestamp: new Date().toISOString(),
        ...entry,
      };
      const line = `${JSON.stringify(record)}\n`;

      await handle.write(line, undefined, 'utf8');
    },

    async close(): Promise<void> {
      if (closed) {
        return;
      }

      closed = true;
      await handle.close();
    },
  };
}
