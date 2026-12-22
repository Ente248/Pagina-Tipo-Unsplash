import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { openOperationLog } from '../../src/shared/operation-log.js';

const tempDirs: string[] = [];

afterEach(async () => {
    while (tempDirs.length > 0) {
        const dir = tempDirs.pop();
        if (dir) {
            await rm(dir, { recursive: true, force: true });
        }
    }
});

describe('OperationLog (H5.2)', () => {
    it('escribe líneas JSON en modo append y permite cerrar de forma idempotente', async () => {
        const dir = await mkdtemp(join(tmpdir(), 'caleidoscopio-log-'));
        tempDirs.push(dir);
        const logPath = join(dir, 'nested', 'operaciones.log');

        const log = await openOperationLog(logPath);
        await log.write({ action: 'create', entity: 'photo', id: 101 });
        await log.write({ action: 'delete', entity: 'favorite', id: 7 });
        await log.close();
        await log.close();

        const content = await readFile(logPath, 'utf8');
        const lines = content.trim().split('\n');

        expect(lines).toHaveLength(2);
        expect(JSON.parse(lines[0])).toMatchObject({ action: 'create', entity: 'photo', id: 101 });
        expect(JSON.parse(lines[1])).toMatchObject({ action: 'delete', entity: 'favorite', id: 7 });
    });

    it('rechaza escrituras después de cerrar el descriptor', async () => {
        const dir = await mkdtemp(join(tmpdir(), 'caleidoscopio-log-'));
        tempDirs.push(dir);
        const logPath = join(dir, 'operaciones.log');

        const log = await openOperationLog(logPath);
        await log.close();

        await expect(log.write({ action: 'update', entity: 'task', id: 1 })).rejects.toThrow(
            'OperationLog ya fue cerrado',
        );
    });
});