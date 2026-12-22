// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';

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
