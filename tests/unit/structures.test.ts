// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';
import { Queue } from '../../src/shared/structures/queue.js';
import { HashTable } from '../../src/shared/structures/hash-table.js';

describe('DoublyLinkedList (H3.1)', () => {
  it('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();

    list.append('obra-2');
    list.prepend('obra-1');
    list.append('obra-3');
    list.prepend('obra-0');

    expect(list.size).toBe(4);
    expect(list.toArray()).toEqual(['obra-0', 'obra-1', 'obra-2', 'obra-3']);
  });

  it('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<number>();

    expect(list.removeAt(0)).toBeUndefined();

    list.append(10);
    list.append(20);
    list.append(30);
    list.append(40);

    expect(list.removeAt(1)).toBe(20);
    expect(list.toArray()).toEqual([10, 30, 40]);
    expect(list.size).toBe(3);

    expect(list.removeAt(0)).toBe(10);
    expect(list.removeAt(1)).toBe(40);
    expect(list.toArray()).toEqual([30]);
    expect(list.size).toBe(1);

    expect(list.removeAt(5)).toBeUndefined();
    expect(list.removeAt(0)).toBe(30);
    expect(list.size).toBe(0);
    expect(list.toArray()).toEqual([]);
  });

  it('toArray recorre de inicio a fin', () => {
    const list = new DoublyLinkedList<string>();

    expect(list.toArray()).toEqual([]);

    list.append('a');
    list.append('b');
    list.append('c');

    expect(list.toArray()).toEqual(['a', 'b', 'c']);
  });
});

describe('Queue (H3.3)', () => {
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const queue = new Queue<string>();

    expect(queue.dequeue()).toBeUndefined();
    expect(queue.peek()).toBeUndefined();

    queue.enqueue('descarga-1');
    queue.enqueue('descarga-2');
    queue.enqueue('descarga-3');

    expect(queue.size).toBe(3);
    expect(queue.peek()).toBe('descarga-1');
    expect(queue.dequeue()).toBe('descarga-1');
    expect(queue.dequeue()).toBe('descarga-2');
    expect(queue.dequeue()).toBe('descarga-3');
    expect(queue.dequeue()).toBeUndefined();
    expect(queue.size).toBe(0);
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    const total = 100_000;

    for (let i = 0; i < total; i++) {
      queue.enqueue(i);
    }

    const drained: number[] = [];
    const start = performance.now();
    for (let i = 0; i < total; i++) {
      const value = queue.dequeue();
      if (value !== undefined) {
        drained.push(value);
      }
    }
    const elapsedMs = performance.now() - start;

    expect(queue.size).toBe(0);
    expect(drained.length).toBe(total);
    expect(drained[0]).toBe(0);
    expect(drained[total - 1]).toBe(total - 1);
    expect(elapsedMs).toBeLessThan(1000);
  });
});

describe('HashTable (H3.4)', () => {
  it('soporta set, get, has, sobrescritura y delete con colisiones', () => {
    const table = new HashTable<string>(2);

    expect(table.get('obra-1')).toBeUndefined();
    expect(table.has('obra-1')).toBe(false);
    expect(table.delete('obra-1')).toBe(false);

    table.set('obra-1', 'Atardecer');
    table.set('obra-2', 'Niebla');
    table.set('obra-3', 'Reflejo');
    table.set('obra-4', 'Silencio');

    expect(table.size).toBe(4);
    expect(table.has('obra-2')).toBe(true);
    expect(table.get('obra-2')).toBe('Niebla');

    // Sobrescritura no debe inflar size
    table.set('obra-2', 'Niebla actualizada');
    expect(table.size).toBe(4);
    expect(table.get('obra-2')).toBe('Niebla actualizada');

    // Borrado
    expect(table.delete('obra-2')).toBe(true);
    expect(table.has('obra-2')).toBe(false);
    expect(table.get('obra-2')).toBeUndefined();
    expect(table.size).toBe(3);
  });

  it('mantiene búsqueda rápida y consistencia con 10.000 registros', () => {
    const table = new HashTable<number>();
    const total = 10_000;

    for (let i = 0; i < total; i++) {
      table.set(`item-${i}`, i * 10);
    }

    expect(table.size).toBe(total);

    const start = performance.now();
    for (let i = 0; i < total; i++) {
      expect(table.get(`item-${i}`)).toBe(i * 10);
    }
    const elapsedMs = performance.now() - start;

    expect(table.get('item-inexistente')).toBeUndefined();
    expect(elapsedMs).toBeLessThan(500);
  });
});