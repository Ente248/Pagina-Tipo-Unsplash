// Pruebas unitarias de la pila de ejemplo. Úsalas como modelo para las tuyas.
// Patrón de cada prueba: preparar → actuar → comprobar.
import { describe, expect, it } from 'vitest';
import { Stack } from '../../src/shared/structures/stack.ts';
import { UndoRedoManager } from '../../src/shared/structures/stack.ts';

describe('Stack', () => {
  it('empieza vacía', () => {
    const stack = new Stack<number>();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size).toBe(0);
    expect(stack.pop()).toBeUndefined();
  });

  it('devuelve los elementos en orden inverso (LIFO)', () => {
    const stack = new Stack<string>();
    stack.push('a');
    stack.push('b');
    stack.push('c');
    expect(stack.pop()).toBe('c');
    expect(stack.pop()).toBe('b');
    expect(stack.pop()).toBe('a');
    expect(stack.isEmpty()).toBe(true);
  });

  it('peek mira el tope sin quitarlo', () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.push(2);
    expect(stack.peek()).toBe(2);
    expect(stack.size).toBe(2);
  });

  it('clear la vacía', () => {
    const stack = new Stack<number>();
    stack.push(1);
    stack.clear();
    expect(stack.size).toBe(0);
    expect(stack.peek()).toBeUndefined();
  });

  it('soporta 100.000 elementos', () => {
    const stack = new Stack<number>();
    for (let i = 0; i < 100_000; i++) stack.push(i);
    expect(stack.size).toBe(100_000);
    expect(stack.pop()).toBe(99_999);
  });
});

describe('UndoRedoManager (H3.2)', () => {
  it('permite deshacer y rehacer en orden', () => {
    const manager = new UndoRedoManager<string>();
    manager.record('estado-1');
    manager.record('estado-2');

    expect(manager.canUndo).toBe(true);
    expect(manager.undo('estado-3')).toBe('estado-2');
    expect(manager.undo('estado-2')).toBe('estado-1');
    expect(manager.canRedo).toBe(true);

    expect(manager.redo('estado-1')).toBe('estado-2');
    expect(manager.redo('estado-2')).toBe('estado-3');
  });

  it('limpia redo al registrar un nuevo estado', () => {
    const manager = new UndoRedoManager<string>();
    manager.record('filtro-todos');
    manager.undo('filtro-vertical');

    expect(manager.canRedo).toBe(true);

    manager.record('filtro-horizontal');
    expect(manager.canRedo).toBe(false);
    expect(manager.redo('filtro-horizontal')).toBeUndefined();
  });

  it('devuelve undefined y limpia bien cuando está vacío', () => {
    const manager = new UndoRedoManager<number>();

    expect(manager.canUndo).toBe(false);
    expect(manager.canRedo).toBe(false);
    expect(manager.undo(10)).toBeUndefined();
    expect(manager.redo(10)).toBeUndefined();

    manager.record(1);
    manager.clear();
    expect(manager.canUndo).toBe(false);
    expect(manager.canRedo).toBe(false);
  });
});