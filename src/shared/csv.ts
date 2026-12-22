export type CsvRow = Record<string, string | number | boolean | null | undefined>;

function escapeCell(value: string | number | boolean | null | undefined): string {
    const raw = value === null || value === undefined ? '' : String(value);
    const needsQuotes = /[",\r\n]/.test(raw);
    const escaped = raw.replace(/"/g, '""');
    return needsQuotes ? `"${escaped}"` : escaped;
}

/** Convierte filas a texto CSV con cabecera. */
export function toCsv(columns: string[], rows: CsvRow[]): string {
    const headerLine = columns.map(escapeCell).join(',');
    const dataLines = rows.map((row) =>
        columns.map((col) => escapeCell(row[col])).join(','),
    );
    return [headerLine, ...dataLines].join('\n');
}

/** Parsea texto CSV con cabecera a un arreglo de objetos. */
export function parseCsv(csvText: string): Record<string, string>[] {
    const rows: string[][] = [];
    let currentRow: string[] = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < csvText.length; i++) {
        const ch = csvText[i];
        const next = csvText[i + 1];

        if (inQuotes) {
            if (ch === '"' && next === '"') {
                currentField += '"';
                i++;
            } else if (ch === '"') {
                inQuotes = false;
            } else {
                currentField += ch;
            }
            continue;
        }

        if (ch === '"') {
            inQuotes = true;
        } else if (ch === ',') {
            currentRow.push(currentField);
            currentField = '';
        } else if (ch === '\r' && next === '\n') {
            currentRow.push(currentField);
            rows.push(currentRow);
            currentRow = [];
            currentField = '';
            i++;
        } else if (ch === '\n' || ch === '\r') {
            currentRow.push(currentField);
            rows.push(currentRow);
            currentRow = [];
            currentField = '';
        } else {
            currentField += ch;
        }
    }

    if (currentField.length > 0 || currentRow.length > 0) {
        currentRow.push(currentField);
        rows.push(currentRow);
    }

    const nonEmptyRows = rows.filter((r) => r.some((cell) => cell.trim().length > 0));
    if (nonEmptyRows.length === 0) {
        return [];
    }

    const [headers, ...body] = nonEmptyRows;
    return body.map((cells) => {
        const record: Record<string, string> = {};
        headers.forEach((header, idx) => {
            record[header] = cells[idx] ?? '';
        });
        return record;
    });
}