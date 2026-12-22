import { describe, expect, it } from 'vitest';
import { parseCsv, toCsv } from '../../src/shared/csv.js';

describe('CSV (H5.3)', () => {
    it('exporta e importa filas respetando comas, comillas y saltos de línea', () => {
        const csv = toCsv(
            ['id', 'title', 'notes'],
            [
                { id: 1, title: 'Atardecer', notes: 'Línea 1\nLínea 2' },
                { id: 2, title: 'Cita "especial", hoy', notes: null },
            ],
        );

        const parsed = parseCsv(csv);

        expect(parsed).toEqual([
            { id: '1', title: 'Atardecer', notes: 'Línea 1\nLínea 2' },
            { id: '2', title: 'Cita "especial", hoy', notes: '' },
        ]);
    });

    it('devuelve arreglo vacío para entrada vacía', () => {
        expect(parseCsv('')).toEqual([]);
        expect(parseCsv('   \n  ')).toEqual([]);
    });
});