// Registro mínimo. `debug` solo escribe cuando DEBUG=true y no estamos en producción (historia H2.2).
// En producción nunca debe aparecer ningún mensaje de depuración.

const isProduction = process.env.NODE_ENV === 'production';
const debugEnabled = !isProduction && process.env.DEBUG === 'true';

function stamp(): string {
  return new Date().toISOString();
}

export const logger = {
  info(message: string): void {
    console.log(`${stamp()} INFO  ${message}`);
  },
  error(message: string, error?: unknown): void {
    console.error(`${stamp()} ERROR ${message}`, error ?? '');
  },
  debug(message: string): void {
    if (debugEnabled) {
      console.log(`${stamp()} DEBUG ${message}`);
    }
  },
};